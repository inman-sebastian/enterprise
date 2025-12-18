import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const currentCWD = path.resolve(process.cwd());
const filesToClean = ['.DS_Store', 'Thumbs.db'];
const directoriesToClean = ['dist', 'node_modules'];
