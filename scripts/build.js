//BUILDS THE PRODUCTION BUNDLE STARTING FROM src/Base/clientEntry
if (process.env.NODE_ENV !== 'production') {
    throw new Error('Build script should only be executed with .env variables set for production mode')
}
process.env.BABEL_ENV = process.env.NODE_ENV; //copied from CRA build script, 

import '#env' //populate process.env
import makeLogger from '#logger'
import chalk from 'chalk'
import webpack from 'webpack'
import { resolve, relative } from 'path'
import logStats from './webpackLogger.js'
import { emptyDirSync } from 'fs-extra'
//had to graft require function in for compatibility with CRA
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const configFactory = require('../config/client/CRA/webpack.config')

//logging features
const logger = makeLogger('wp', 'cyan')
const webpackLogPath = resolve(process.env.BUILD_PATH, 'webpack_stats.json')
const printBundleTrace = process.env.PRINT_BUNDLE_TRACE === 'true'

const watching = process.argv.includes('--watch');
logger(`${chalk.keyword('dodgerblue').bold('Building Production Bundle ')}${chalk.keyword('cyan').bold(watching? '- Watch Mode': '')}`)

const clientConfig = configFactory(process.env.NODE_ENV)
const compiler = webpack(clientConfig);

compiler.hooks.compile.tap('compile', () => {
    logger(`${chalk.keyword('dodgerblue').bold('Compiling...')}`)
});
compiler.hooks.watchRun.tap('watchRun', () => {
    //hasn't been thoroughly tested...
    // logger(`${chalk.blue.bold('watchRun')}`)
    emptyDirSync(process.env.BUILD_PATH)
});

if (watching) {
    compiler.hooks.invalid.tap('invalid', () => {
        logger(`${chalk.keyword('gold').bold('Bundle Invalidated after changes to src detected')}`)
    });
    compiler.watch({
        aggregateTimeout: 1200,
        ignored: /node_modules/,
        stdin: true, //stops watching when stdin closes
    }, compilationCallback)
}
else {
    compiler.run(compilationCallback)
}


function compilationCallback(err, stats) {
    if (err) {
        logger(`${chalk.keyword('crimson').bold('Fatal Build Error')}`)
        logger(`${chalk.keyword('crimson').bold(err)}`)
    }
    else {
        logStats(stats, webpackLogPath, printBundleTrace)
            .then(() => {
                logger(`${chalk.keyword('dodgerblue').bold(`Bundling Successful! Stats printed @`)} ${chalk.keyword('cyan').bold('./' + relative('', webpackLogPath))}`)
                if (!printBundleTrace) logger(`${chalk.keyword('powderblue').bold('(Bundle Trace omitted from console log)')}`)
            })
            .catch(e => {
                logger(`${chalk.keyword('crimson').bold(`Bundling Failed! Details printed @`)} ${chalk.keyword('tomato').bold('./' + relative('', webpackLogPath))}`)
            })
            .finally(() => {
                if (watching) logger(`${chalk.keyword('cyan').bold('Watching ./src/** ...')}`)
            })
    }
}
