/**
 * Checks if the current environment is a browser environment.
 * @returns {boolean} True if running in a browser, false otherwise.
 */
export function isBrowserEnvironment(): boolean {
    return (
        typeof window !== 'undefined' &&
        typeof window.document !== 'undefined' &&
        typeof navigator !== 'undefined'
    )
}

/**
 * Checks if the current environment is a Node.js environment.
 * @returns {boolean} True if running in Node.js, false otherwise.
 */
export function isNodeEnvironment(): boolean {
    return (
        !isBrowserEnvironment() &&
        typeof process !== 'undefined' &&
        process.versions != null &&
        process.versions.node != null   
    )
}
