import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const envPath = path.resolve(__dirname, '.env');
let NODE_ENV = process.env.NODE_ENV;
if (!NODE_ENV) {
    process.env.NODE_ENV = 'development'
    NODE_ENV = 'development'
}

const dotenvFiles = [
    `${envPath}.${NODE_ENV}.local`,
    NODE_ENV !== 'test' && `${envPath}.local`,
    `${envPath}.${NODE_ENV}`,
    envPath,
].filter(Boolean);

dotenvFiles.forEach(dotenvFile => {
    if (fs.existsSync(dotenvFile)) {
        require('dotenv-expand')(
            require('dotenv').config({
                path: dotenvFile,
            })
        );
    }
});
