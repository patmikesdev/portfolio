import config from '#API_Config';
import chalk from 'chalk'
import makeLogger from '#logger'
import { spawn, execSync } from 'child_process';
import {
    openSync,
    readdirSync,
    writeFileSync,
    readFileSync,
    existsSync,
} from 'fs';
import { relative } from 'path'
const { resolveDB } = config;

const logger = makeLogger('mongo', 'magenta')
const logCount = readdirSync(resolveDB('mongodLogs')).length;
let subProcess;
let pidPath = resolveDB('utils/.daemonPID.txt');
if (!existsSync(pidPath)) {
    writeFileSync(pidPath, '');
}

export function trackDaemon(pid, startedByServer = false) {
    writeFileSync(pidPath, JSON.stringify({ pid, startedByServer }));
}

export function checkDaemon(log = false) {
    let daemon = readFileSync(pidPath, { encoding: 'utf8' });
    if (daemon) {
        daemon = JSON.parse(daemon);
        try {
            if (process.kill(daemon.pid, 0)) {
                if (log) logger(`${chalk.keyword('mediumorchid').bold('mongod Daemon running with pid:')} ${chalk.keyword('magenta').bold(daemon.pid)}`)
                return daemon;
            } else {
                writeFileSync(pidPath, ``); //catches case where daemon was killed manually, but pid file wasn't set to empty
                return false;
            }
        } catch (e) {
            logger(`${chalk.keyword('crimson').bold('checkDaemon error')}`)
            logger(`${chalk.keyword('tomato').bold(e)}`)
            return false; //process.kill(pid, 0) used to test for existence of process. Does nothing if exists, throws error if doesn't exist.
        }
    } else return false;
}

export function killDaemon() {
    let daemon = checkDaemon();
    if (!daemon) {
        logger(`${chalk.keyword('mediumorchid').bold('No running db Daemon to kill')}`)
    } else {
        // let pid = daemon.pid
        try {
            if (process.kill(daemon.pid, 'SIGINT')) {
                writeFileSync(pidPath, ``);
                logger(`${chalk.keyword('mediumorchid').bold('mongodb Daemon killed successfully, former pid:')} ${chalk.keyword('magenta').bold(daemon.pid)}`)
            }
        } catch (e) {
            logger(`${chalk.keyword('crimson').bold('Error, failed to kill mongodb Daemon.')}`)
            logger(`${chalk.keyword('tomato').bold('Still running at pid:')} ${chalk.keyword('magenta').bold(daemon.pid)}`)
        }
    }
}

export function spawnDaemon(startedByServer = false) {
    let daemon = checkDaemon();
    if (daemon) {
        logger(`${chalk.keyword('mediumorchid').bold('MongoDB Daemon already running w/ pid:')} ${chalk.keyword('magenta').bold(daemon.pid)}`)
    } else {
        const outPath = resolveDB(`mongodLogs/out_${logCount}.log`);
        logger(`${chalk.keyword('mediumorchid').bold('Attempting to launch a child mongod process')}`)
        //When using the detached option to start a long-running process, the process will not stay running in the background after the parent exits unless it is provided with a stdio configuration that is not connected to the parent. If the parent's stdio is inherited, the child will remain attached to the controlling terminal.
        const out = openSync(outPath, 'a');
        const err = openSync(outPath, 'a');
        subProcess = spawn(
            `${config.mongodPath}`,
            [
                `--dbpath "${config.dbPath}"`,
                `--bind_ip ${config.dbHost}`,
                `--port ${config.dbPort}`,
                `--directoryperdb`,
            ],
            {
                detached: true,
                stdio: ['ignore', out, err],
                shell: true,
            }
        );
        subProcess.once('spawn', () => {
            subProcess.unref();
            logger(`${chalk.keyword('mediumorchid').bold('mongod spawned with pid: ')}${chalk.keyword('magenta').bold(subProcess.pid)}`)
            logger(`${chalk.keyword('mediumorchid').bold('mongod logFile path: ')}${chalk.keyword('magenta').bold(relative('', outPath))}`)
            trackDaemon(subProcess.pid, startedByServer);
        });
        return { pid: subProcess.pid, startedByServer };
    }
}

export function shell() {
    logger(`${chalk.keyword('mediumorchid').bold('Attempting to launch a Mongo Shell')}`)
    try {
        execSync(
            `mongo mongodb://${config.dbHost}:${config.dbPort}/${config.db}`,
            {
                stdio: 'inherit',
                shell: true,
            }
        );
    } catch (e) {
        logger(`${chalk.keyword('crimson').bold('Mongo Shell could not connect to a running mongo server')}`)
        logger(`${chalk.keyword('tomato').bold(e)}`)
        throw e;
    }
}

export function clearLogs() {
    if (checkDaemon()) {
        logger(`${chalk.keyword('tomato').bold("Won't delete logs while daemon is still writing to one")}`)
        logger(`${chalk.keyword('tomato').bold("Kill Daemon and then try again")}`)
        return;
    }
    logger(`${chalk.keyword('mediumorchid').bold("Deleting all mongod log files")}`)
    execSync(`rm "${resolveDB('mongodLogs')}"/*`);
}

//SWITCHED TO USING A GENERAL PURPOSE DB MANAGER SCRIPT WITH INQUIRER, THIS WAS ORIGINAL VERSION

//FORMER SCRIPTS WERE
//     "clearLogs": "rm ./database/mongodLogs/*",
//     "clearMongo": "rm -R ./database/.mongo/*",
//     "mongoDaemon": "node ./database/utils/dbDaemon.js launchDaemon",
//     "killDaemon": "node ./database/utils/dbDaemon.js killDaemon",
//     "mongoShell": "node database/utils/dbDaemon.js shell",
//     "clearUsers": "node database/utils/dbDaemon.js clearUsers",
//     "clearDB": "node database/utils/dbDaemon.js clearDB",
//     "mongoose": "node database/utils/mongoose.connection.js"

//to enable use via npm scripts and command line args
// let cmd = process.argv[2]
// if (cmd) {
//     // logger(cmd)
//     switch (cmd) {
//         case 'launchDaemon':
//             spawnDaemon();
//             break;
//         case 'killDaemon':
//             killDaemon();
//             break;
//         case 'shell':
//             //come back later and fix async structure?
//             try {
//                 shell()
//                 logger(`---- Mongo Shell Exited ----`)
//             }
//             catch (e) {
//                 // console.warn(`---- Mongo Shell could not connect to a running mongo server ----`)
//                 spawnDaemon();
//                 logger(`---- Waiting for mongod Server to spin up ----`)
//                 setTimeout(() => {
//                     shell()
//                     logger(`---- Mongo Shell Exited ----`)
//                 }, 2000) //wait 2 seconds, try shell again.
//             }
//             break;
//         case 'clearUsers':
//             logger(`---- Attempting to drop users collection from db ${config.db} ----`)
//             execPromise(`mongo ${config.dbURL} --eval 'db.users.drop()'`)
//                 .then(result => {
//                     logger(result.stdout);
//                 })
//             break;
//         case 'clearDB':
//             logger(`---- Attempting to drop db ${config.db} ----`)
//             execPromise(`mongo ${config.dbURL} --eval 'db.dropDatabase()'`)
//                 .then(result => {
//                     logger(result.stdout);
//                 })
//             break;
//     }
// }
