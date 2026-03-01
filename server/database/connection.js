import config from '#config'
import chalk from 'chalk'
import makeLogger from '#logger'
import mongoose from 'mongoose';

const logger = makeLogger('db', 'magenta')

mongoose.connection.on('open', () => {
    logger(`${chalk.keyword('mediumorchid').bold('Mongoose now')} ${chalk.keyword('magenta').bold('connected')}`)
});

async function connect() {
    logger(`${chalk.keyword('mediumorchid').bold('Attempting to connect Mongoose to MongoDB')}`)
    return (
        mongoose.connection.readyState === 1
            ? mongoose.createConnection(config.mongoURI, {
                serverSelectionTimeoutMS: 5000,
            })
            : mongoose.connect(config.mongoURI, {
                serverSelectionTimeoutMS: 5000,
            })
    )
        .then(registerListeners);
}

function disconnect() {
    logger(`${chalk.keyword('mediumorchid').bold('Closing Mongoose Connection')}`)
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
