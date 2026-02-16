//SCRIPT FOR POPULATING process.env, BASED UPON env.js FROM C.R.A.

import fs from 'fs'
import path from 'path'
import chalk from 'chalk'
//graft require function in for compatibility
import { createRequire } from 'module'
const require = createRequire(import.meta.url)

const envPath = path.resolve(fs.realpathSync(process.cwd()), 'config/env/.env');
let NODE_ENV = process.env.NODE_ENV;
if (!NODE_ENV) {
    console.log(chalk.yellow.bold('process.env.NODE_ENV was not specified, defaulting to "development"' ))
    process.env.NODE_ENV = 'development'
    NODE_ENV = 'development'
}

const dotenvFiles = [
    `${envPath}.${NODE_ENV}.local`,
    // Don't include `.env.local` for `test` environment
    // since normally you expect tests to produce the same
    // results for everyone
    NODE_ENV !== 'test' && `${envPath}.local`,
    `${envPath}.${NODE_ENV}`,
    envPath,
].filter(Boolean);

// Load environment variables from .env* files. Suppress warnings using silent
// if this file is missing. dotenv will never modify any environment variables
// that have already been set.  Variable expansion is supported in .env files.
// https://github.com/motdotla/dotenv
// https://github.com/motdotla/dotenv-expand
dotenvFiles.forEach(dotenvFile => {
    if (fs.existsSync(dotenvFile)) {
        require('dotenv-expand')(
            require('dotenv').config({
                path: dotenvFile,
            })
        );
    }
});

// console.log(process.env)