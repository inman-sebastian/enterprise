export interface SerializedError {
    name?: string;
    error: string;
    stack?: string[];
    message?: string;
    cause?: SerializedError | unknown;
    [key: string]: unknown;
}

/**
 * Serializes an Error object into a plain object, capturing its properties,
 * including nested causes, while preventing excessive recursion.
 * @param error The Error object to serialize.
 * @param depth Current recursion depth (used internally).
 * @param maxDepth Maximum allowed recursion depth to prevent infinite loops.
 * @returns A {@link SerializedError} object representing the error.
 */
export function serializeError<T extends Error = Error>(error: T, depth: number = 0, maxDepth: number = 10): SerializedError {
    // List of known Error properties to handle explicitly.
    const knownProperties = ['name', 'message', 'stack', 'cause'];

    // List of unknown properties to serialize dynamically.
    const unknownProperties = Object.keys(error).filter(key => !knownProperties.includes(key));

    // Prevent excessive recursion in case of deeply nested causes.
    if (depth >= maxDepth) return { error: 'Max serialization depth exceeded' };

    // Start building the serialized error object.
    // Include the basic string representation and stack trace.
    const serialized: SerializedError = {
        error: error.toString(),
        stack: error.stack?.split('\n').map(line => line.trim()),
    }

    // Include the error name of non-standard errors.
    if (error.name && error.name !== 'Error') {
        serialized.name = error.name;
    }

    // Include the error message if present.
    if (error.message) {
        serialized.message = error.message;
    }

    // Recursively serialize the cause if it exists.
    if ('cause' in error && error.cause !== undefined) {
        if (error.cause instanceof Error) {
            serialized.cause = serializeError(error.cause, depth + 1, maxDepth);
        } else {
            serialized.cause =error.cause;
        }
    }
    
    // Serialize any additional unknown properties.
    for (const key of unknownProperties) {
        try {
            const value = (error as any)[key];
            if (value instanceof Error) {
                serialized[key] = serializeError(value, depth + 1, maxDepth);
            } else if (typeof value !== 'function') {
                serialized[key] = value;
            }
        } catch {
            // noop
        }
    }

    return serialized;
}
