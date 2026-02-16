import config from '#UI_Config'
import chalk from 'chalk'
import express from 'express'
import morgan from 'morgan'
import path from 'path'
import {existsSync} from 'fs'
import makeLogger from '#logger'
import SourceMapSupport from 'source-map-support'
import { createProxyMiddleware, fixRequestBody } from 'http-proxy-middleware'
import cluster from 'cluster'
SourceMapSupport.install();

const { NODE_ENV, WRITE_DEV_BUNDLE_TO_DISK, ENABLE_DEV_MW } = process.env

//ensures compilation of src code ready before listening
let webpackReady = false;

//managing differrences if server is run as part of a cluster
const clusterID = cluster.isWorker ? cluster.worker.id : null
const logger = makeLogger(`ui${clusterID? ' #'+clusterID : ''}`, 'lime')

export const app = express();

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))

app.use('/api', createProxyMiddleware({
    target: process.env.PROXY_TARGET,
    changeOrigin: true,
    onProxyReq: fixRequestBody,
    logProvider: proxyLogProvider
}));

if (NODE_ENV !== 'production' && ENABLE_DEV_MW === 'true') {
    //alternative to using a separate webpack dev server, wasn't able to replicate all the functionality of CRA though
    //custom webpack middleware that bundles src/, updates with HMR, and logs stats in format I want
    //Used dynamic importing to avoid importing all the extra client side code (like webpack config etc) when not in dev mode
    //Because I'm dynamically importing dev and hot middleware, won't be ready to mount onto app right away
    //However, I HAVE to mount the middleware at this point in the overall middleware chain
    //Workaround where I mount two anonymous functions that will each call another variable function 
    //Variable functions get redefined to the requisite middleware after import() is complete

    //devMW will get redefined after import()
    let devMW = (req, res, next) => { logger('baseDevMw'); next() }
    //hotMW will get redefined after import()
    let hotMW = (req, res, next) => { logger('baseHotMw'); next()}
    // mounting happens at correct point in middleware chain
    app.use((req, res, next)=> devMW(req, res, next))
    if(config.enableHMR) app.use((req, res, next)=> hotMW(req, res, next))

    import("../../scripts/webpackDevMW.js").then(webpackMW => {
        let {devMWInstance, hotMWInstance} = webpackMW.default(app, config, setWebpackReady)
        devMW = devMWInstance
        hotMW = hotMWInstance
    })
}
else {
    if (existsSync(config.static)) webpackReady = true; //need to signal to server static assets are ready to go
}

app.use(
    express.static(config.static, {
        extensions: ['html', 'css', 'js', 'png', 'ico', 'json', 'pdf'],
    })
);

app.get('*', (req, res, next) => {
    logger(`${chalk.keyword('tomato').bold(` * route handler hit for ${req.url}`)}`)
    if ((/hot-update\./).test(req.url)) res.status(404).end() //not sure yet why some of these requests are falling through to here
    else {
        if (NODE_ENV === 'production' || WRITE_DEV_BUNDLE_TO_DISK === 'true') res.sendFile(path.resolve(process.env.BUILD_PATH, 'index.html'))
        else res.redirect('/') //haven't yet figured out how to serve the index.html file from webpack devMiddleware memory (EG when WRITE_DEV_BUNDLE_TO_DISK is false)
    }
});

app.use((err, req, res, next) => {
    // debugger;
    logger(err)
    res.status(500).end()
})


export const start = async () => {
    logger(`${chalk.green.bold(`Launching UI Server: `) + chalk.keyword('lime').bold(NODE_ENV === 'development' ? 'Dev Mode' : 'Production Mode')}`)
    startListening()
}

process.on('SIGINT', () => gracefulShutdown('SIGINT'))

//signal used by nodemon to trigger a reload
process.once('SIGUSR2', () => gracefulShutdown('SIGUSR2'))

function startListening() {
    if (!webpackReady) {
        logger(`${chalk.keyword('darkseagreen').bold(`(UI Server waiting for initial webpack compilation before listening)`)}`)
    }
    else {
        app.listen(config.port, () => {
            // console.log(`---- ${chalk.green.bold(`UI Server Listening @ port:`)} ${chalk.keyword('lime').bold(config.port)} ----`)
            logger(`${chalk.green.bold(`UI Server Listening @ port:`)} ${chalk.keyword('lime').bold(config.port)}`)
            if (NODE_ENV === 'production') {
                // console.log(`---- ${chalk.green.bold(`Serving static files from:`)} ${chalk.keyword('lime').bold(path.relative('../', config.static) + '/')} ----`)
                logger(`${chalk.green.bold(`Serving static files from:`)} ${chalk.keyword('lime').bold(path.relative('../', config.static) + '/')}`)
            }
        })
    }
}

function setWebpackReady() {
    if (!webpackReady) {
        webpackReady = true;
        startListening();
    }
}

function gracefulShutdown(signal) {
    if (signal === 'SIGUSR2') logger(`${chalk.keyword('gold').bold('Nodemon restart triggered for')} ${chalk.yellow.bold('UI Server')}`)
    logger(`${chalk.green.bold('Shutting Down UI Server')}`)
    process.removeAllListeners()
    logger(`${chalk.green.bold('UI Server Shutdown complete')}`)
    queueMicrotask(process.exit)
}

function proxyLogProvider(provider) {
    const proxyLogger = makeLogger(clusterID ? `proxy #${clusterID}`: `proxy`, 'lime')
    const myCustomProvider = {
        log: str => proxyLogger(`${chalk.keyword('springgreen').bold(str)}`),
        debug: str => proxyLogger(`${chalk.keyword('springgreen').bold(str)}`),
        info: str => proxyLogger(`${chalk.keyword('springgreen').bold(str)}`),
        warn: str => proxyLogger(`${chalk.keyword('springgreen').bold(str)}`),
        error: str => proxyLogger(`${chalk.keyword('springgreen').bold(str)}`),
    };
    return myCustomProvider;
}
