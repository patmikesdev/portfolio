// if (process.env.NODE_ENV !== 'production') {
//     throw new Error('Build script should only be executed with .env variables set for production mode')
// }
// process.env.BABEL_ENV = process.env.NODE_ENV; //copied from CRA build script, 

// import config from '#serverConfig'
// import chalk from 'chalk'
// import webpack from 'webpack'
// import {relative} from 'path'
// import logStats from './webpackLogger.js'

// //had to graft require function in for compatibility with CRA
// import { createRequire } from 'module'
// const require = createRequire(import.meta.url)
// const configFactory = require('../../appClient/config/webpack.config')

// console.log(`---- ${chalk.green.bold('Building Production Bundle')} ----`)
// const clientConfig = configFactory(process.env.NODE_ENV)
// const compiler = webpack(clientConfig);
// compiler.hooks.compile.tap('compile', () => {
//     console.log(`---- ${chalk.green.bold('Compiling...')} ----`)
// });
// if (process.argv.includes('--watch')) {
//     compiler.hooks.invalid.tap('invalid', () => {
//         console.log(`---- ${chalk.keyword('orange').bold('Bundle Invalidated after changes to src detected')} ----`)
//     });
//     compiler.hooks.done.tap('done', async (stats) => {
//         // logStats(stats, config.webpackLogPath, config.printBundleTrace)
//         .then(finisher('watching'))
//     });
//     compiler.watch({
//         aggregateTimeout: 1200,
//         ignored: /node_modules/,
//         stdin: true, //stops watching when stdin closes
//     },
//         () => { }
//     )
// }
// else {
//     compiler.hooks.done.tap('done', async (stats) => {
//         // logStats(stats, config.webpackLogPath, config.printBundleTrace)
//         .then(finisher())
//     });
//     compiler.run(() => { })
// }

// //ommitted steps about copying public folder, unneccessary for me

// function finisher(watching = false) {
//     return () => {
//         console.log(`---- ${chalk.green.bold(`Bundling Successful! Stats printed @`)} ${chalk.keyword('lime').bold(relative('../', config.webpackLogPath))} ----`)
//         if (!config.printBundleTrace) console.log(`---- ${chalk.keyword('plum').bold('Bundle Trace omitted from console log')} ----`)
//         if (watching) console.log(`---- ${chalk.keyword('aquamarine').bold('Webpack watch mode enabled')} ----`)
//     }
//     //passed to logger 
// }

