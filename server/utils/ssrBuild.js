//GAVE UP ON, TOO MANY ISSUES, NOT ENOUGH RESOURCES AVAILABLE AT THE MOMENT TO FIGURE OUT

// if (!process.env.NODE_ENV) process.env.NODE_ENV = 'development'
// process.env.BABEL_ENV = process.env.NODE_ENV; //copied from CRA build script, 

// import config from '#serverConfig'
// import chalk from 'chalk'
// import webpack from 'webpack'
// import logStats from './webpackLogger.js'
// import nodeExternals from 'webpack-node-externals'
// import {resolve, relative} from 'path'
// import { realpathSync } from 'fs'
// import {emptyDirSync} from 'fs-extra'

// //had to graft require function in for compatibility with CRA
// import { createRequire } from 'module'
// const require = createRequire(import.meta.url)
// const configFactory = require('../../appClient/config/ssr_webpack.config')

// //paths utilized
// // const appDirectory = realpathSync(process.cwd());
// // const ssr_entryPoint = resolve(appDirectory, 'src/Base/serverEntry.js');
// // const ssr_entryPoint = resolve(appDirectory, 'appServer/index.js');
// const ssr_folder = resolve(process.env.BUILD_PATH, 'server')
// const statsPath = resolve(ssr_folder, 'SSR_bundle_stats.json') 

// console.log(`---- ${chalk.green.bold('Generating Bundle for Server Side Rendering')} ----`)
// const clientConfig = configFactory(process.env.NODE_ENV); 
// //have to make some changes to this to accomodate target : Node, 
// // clientConfig.target = ['node']
// // clientConfig.externals = [nodeExternals()]
// //path to server Entry
// // clientConfig.entry = {}; 
// // clientConfig.entry[process.env.APP_ENTRY_NAME] = ssr_entryPoint
// //change the output options
// //didn't change output.path to build/server, because I want assets and other stuff to match the original build/static/.... structure
// // clientConfig.output.filename = 'server/index.js'
// // clientConfig.output.clean = false
// //remove webpack HTML plugin, and inlineChunkPlugin?
// clientConfig.plugins.shift(); 
// clientConfig.plugins.shift(); 
// // console.log(clientConfig)

// const compiler = webpack(clientConfig);
// compiler.hooks.compile.tap('compile', () => {
//     console.log(`---- ${chalk.green.bold('Compiling SSR Code...')} ----`)
// });
// compiler.hooks.failed.tap('failed', (err) => {
//     console.log(`---- ${chalk.keyword('tomato').bold('Compilation failed! You suck!')} ----`)
//     console.log(err)
// });
// compiler.hooks.done.tap('done', async (stats) => {
//     logStats(stats, statsPath, config.printBundleTrace)
//         .then(() => {
//             console.log(`---- ${chalk.green.bold(`SSR Bundling Successful! Stats printed @`)} ${chalk.keyword('lime').bold(relative('../', statsPath))} ----`)
//             if (!config.printBundleTrace) console.log(`---- ${chalk.keyword('plum').bold('Bundle Trace omitted from console log')} ----`)
//             // console.log(`---- ${chalk.keyword('aquamarine').bold('Webpack HMR watching src...')} ----`)
//         });
// })
// emptyDirSync(ssr_folder) //since I'm not using output clean here, have to manually remove prior contents
// compiler.run(() => { })
