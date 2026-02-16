import webpack from 'webpack'
import devMW from 'webpack-dev-middleware'
import hotMW from 'webpack-hot-middleware'
import makeLogger from '#logger'
// import evalSourceMapMiddleware from 'react-dev-utils/evalSourceMapMiddleware' //unclear, needs to take server as an arg...
import chalk from 'chalk'
import {relative} from 'path'
import logStats from './webpackLogger.js'
import { emptyDirSync } from 'fs-extra'

//had to graft require function in for compatibility with CRA
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const configFactory = require('../config/client/CRA/webpack.config')

const logger = makeLogger('wp', 'cyan')

export default function applyWebpackDevMW(app, config, setWebpackReady) {
    emptyDirSync(process.env.BUILD_PATH)
    let firstCompilation = true; 
    const clientConfig = configFactory(process.env.NODE_ENV)
    clientConfig.entry[process.env.APP_ENTRY_NAME].push('webpack-hot-middleware/client?reload=true') //not sure about ?reload=true part
    clientConfig.plugins.push(new webpack.HotModuleReplacementPlugin())
    const compiler = webpack(clientConfig);
    //hooks for logging
    compiler.hooks.compile.tap('compile', () => {
        logger(`${chalk.keyword('dodgerblue').bold('Webpack (via dev middleware) Compiling...')}`)
    });
    compiler.hooks.invalid.tap('invalid', () => {
        // can't always clear out directory in dev mode, recompilation doesn't rewrite entire bundle
        // emptyDirSync(process.env.BUILD_PATH) 
        logger(`${chalk.keyword('cyan').bold('Webpack Bundle Invalidated after changes to src detected')}`)
    });
    compiler.hooks.watchRun.tap('watchRun', () => {
        // logger(`${chalk.keyword('cyan').bold('Webpack Bundle watchRun')}`)
    });

    compiler.hooks.done.tap('done', async (stats) => {
        logStats(stats, config.webpackLogPath, config.printBundleTrace)
            .then(() => {
                logger(`${chalk.keyword('dodgerblue').bold(`Bundling Successful! Stats printed @`)} ${chalk.keyword('cyan').bold('./'+relative('', config.webpackLogPath))}`)
                if (!config.printBundleTrace) logger(`${chalk.keyword('powderblue').bold('(Bundle Trace omitted from console log)')}`)
                if (config.writeDevBundle) logger(`${chalk.keyword('powderblue').bold(`!▶ Dev Bundle still being saved to disk under`)} ${chalk.keyword('cyan').bold('./' + relative('', config.static)+'/**')}`)
                if(firstCompilation) setWebpackReady()
                //could come back later and implement auto-opening a browser tab by coopting react-dev-utils/openBrowser, see CRA start script (also has stuff with protocol, urls, etc tho)
            })
            .catch(e => {
                logger(`${chalk.keyword('crimson').bold(`Bundling Failed! Details printed @`)} ${chalk.keyword('tomato').bold('./'+relative('', config.webpackLogPath))}`)
            })
            .finally(() => {
                logger(`${chalk.keyword('dodgerblue').bold('Webpack HMR watching ')} ${chalk.keyword('cyan').bold('./src/**')}`)
                firstCompilation = false; 
            })
    });
    const devMWInstance = devMW(compiler, {
        //this writes my updated file bundle to disk under devBuild/, but omits all the extra hot-update files
        writeToDisk: config.writeDevBundle && (filepath => { return !(/hot-update/.test(filepath)) }),
    })
    return { devMWInstance, hotMWInstance: hotMW(compiler, { log: false }) }
    //mounted differently when used with dynamic import()
    // app.use(mwInstance)
    // app.use(hotMW(compiler, { log: false }))

}


