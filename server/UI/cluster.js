//VERY basic clustering functionality

import cluster from 'cluster'; 
import makeLogger from '#logger'

const logger = makeLogger('ui', 'lime')

function startWorker() {
    const worker = cluster.fork(); 
    logger(`CLUSTER: Worker ${worker.id} started`)
}

if (cluster.isMaster) {
    import('os').then(os => {
        os.cpus().forEach(startWorker)
    })
    cluster.on('disconnect', worker => {
        logger(`CLUSTER: Worker ${worker.id} disconnected from the cluster.`)
    })
    cluster.on('exit', (worker, code, signal) => {
        logger(`CLUSTER: Worker ${worker.id} died with exit code ${code} (${signal})`)
        startWorker(); 
    })
}
else {
    import('./UI_server.js').then(uiServer => {
        uiServer.start()
    })
}

process.once('SIGUSR2', () => gracefulShutdown('SIGUSR2'))

function gracefulShutdown(signal) {
    if (signal === 'SIGUSR2') logger(`${chalk.keyword('gold').bold('Nodemon restart triggered for')} ${chalk.yellow.bold('UI Server')}`)
    else if (!clusterID) console.log('') //start loggging shutdown messages on different line from ^C
}