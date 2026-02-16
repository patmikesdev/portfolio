import config from '#API_Config';
import chalk from 'chalk'
import makeLogger from '#logger'
import mongoose from 'mongoose';
import { spawnDaemon, killDaemon } from '#dbDaemon';

const logger = makeLogger('api', 'lime')
let mongodSubProcess = null;

mongoose.connection.on('open', () => {
    logger(`${chalk.keyword('mediumorchid').bold('Mongoose now')} ${chalk.keyword('magenta').bold('connected')}`)
});

async function connect() {
    logger(`${chalk.keyword('mediumorchid').bold('Attempting to connect Mongoose to MongoDB Server')}`)
    return (
        mongoose.connection.readyState === 1
            ? mongoose.createConnection(config.dbURL, {
                serverSelectionTimeoutMS: 5000,
            })
            : mongoose.connect(config.dbURL, {
                serverSelectionTimeoutMS: 5000,
            })
    )
        .catch((e) => {
            if (e.message ===`connect ECONNREFUSED ${config.dbHost}:${config.dbPort}`) {
                logger(`${chalk.keyword('mediumorchid').bold('Mongoose failed to connect to mongoDB @')} ${chalk.keyword('magenta').bold(`${config.dbHost}:${config.dbPort}`)}`)
                mongodSubProcess = spawnDaemon();
                return mongoose.connect(config.dbURL, {
                    serverSelectionTimeoutMS: 5000,
                });
            } else throw e;
        })
        .then(registerListeners);
}

function disconnect() {
    logger(`${chalk.keyword('mediumorchid').bold('Closing Mongoose Connection')}`)
    if (mongodSubProcess) {
        killDaemon();
    }
    return mongoose.connection.close();
}

function registerListeners() {
    mongoose.connection.on('error', (err) => {
        logger(`${chalk.keyword('crimson').bold('Mongoose connection error:')}`)
        logger(`${chalk.keyword('tomato').bold(err)}`)
    });
    mongoose.connection.on('disconnected', () => {
        logger(`${chalk.keyword('mediumorchid').bold('Mongoose disconnected')}`)
    });
}

export {connect, disconnect};
