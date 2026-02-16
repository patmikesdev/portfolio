import { connect, disconnect } from '#mongooseConnect'
import { checkDaemon, spawnDaemon, killDaemon } from '#dbDaemon'
import config from '#API_Config'
import chalk from 'chalk'
import makeLogger from '#logger'
import express from 'express'
import morgan from 'morgan'
import SourceMapSupport from 'source-map-support'
import MessageRouter from '#MessageRouter'
import ArticleRouter from '#ArticleRouter'
import PerformanceRouter from '#PerformanceRouter'

//for automatically managing mongod Daemon in parallel
let daemon;
SourceMapSupport.install();

const logger = makeLogger('api', 'lime')

export const app = express();
app.enable('trust proxy')

app.use(express.json()) 
app.use(express.urlencoded({ extended: true })) 
app.use(morgan('dev'))

app.use('/api/message', MessageRouter);
app.use('/api/blog', ArticleRouter);
app.use('/api/performance', PerformanceRouter);

app.use('*', (req, res, next) => {
    logger(`${chalk.keyword('tomato').bold(`* route handler hit for ${req.url}`)}`)
    next()
});

app.use((err, req, res, next) => {
    // debugger;
    logger(err)
    res.status(500).end()
})

export const start = async () => {
    logger(`${chalk.green.bold(`Launching API Server: `) + chalk.keyword('lime').bold(process.env.NODE_ENV === 'development' ? 'Dev Mode' : 'Production Mode')}`)
    daemon = checkDaemon(true) //if daemon launched separate from server, daemon.startedByServer will be false
    if (!daemon) {
        daemon = spawnDaemon(true) //here, daemon.startedByServer will be true
    }
    connect()
        .then(() => {
            app.listen(config.port, () => {
                logger(`${chalk.green.bold(`API Server Listening @ port:`)} ${chalk.keyword('lime').bold(config.port)}`)
            })
        })
        .catch(e => logger('Caught from server', e))
}

process.on('SIGINT', () => gracefulShutdown('SIGINT'))

//signal used by nodemon to trigger a reload
process.once('SIGUSR2', () => gracefulShutdown('SIGUSR2'))

function gracefulShutdown(signal) {
    if (signal === 'SIGUSR2') logger(`${chalk.keyword('gold').bold('Nodemon restart triggered for')} ${chalk.yellow.bold('API Server')}`)
    logger(`${chalk.green.bold('Shutting Down API Server')}`)

    disconnect()
        .then(() => {
            process.removeAllListeners()
            if (signal === 'SIGINT') {
                if (daemon.startedByServer) killDaemon() //think this might be source of console issue, not waiting for this to finish??
                else logger(`${chalk.keyword('mediumorchid').bold(`mongodb Daemon launched independent of server, still running at pid: `)}${chalk.keyword('magenta').bold(daemon.pid)}`)
            }
            logger(`${chalk.green.bold('API Server Shutdown complete')}`)
            queueMicrotask(process.exit)
            // setTimeout(process.exit, 500) //weird, when I started using chalk colors, Microtask was executing before logging finished
        })
}