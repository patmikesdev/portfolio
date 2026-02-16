import { resolve } from 'path'

//populate process.env
import '#env'

let serverConfig = {
    port: parseInt(process.env.UI_SERVER_PORT) || 7070,
    static: resolve((process.env.BUILD_PATH || 'build/devBuild')),
    enableHMR: (process.env.ENABLE_HMR || 'true') === 'true', //enabled by default 
    webpackLogPath: resolve(process.env.BUILD_PATH, 'webpack_stats.json'),
    printBundleTrace: false,
    writeDevBundle: process.env.NODE_ENV === 'development' && process.env.WRITE_DEV_BUNDLE_TO_DISK === 'true',
}

export default serverConfig; 