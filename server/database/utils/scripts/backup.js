import config from '#config';
import util from 'util';
import { exec } from 'child_process';

const execPromise = util.promisify(exec);

export default function backup(fileName) {
    console.log(`---- Creating db backup / seed ----\n`);
    let command = `mongodump --uri "${config.mongoURI}" --out ./${fileName}/`;
    return execPromise(command, {
        cwd: config.resolveDB('seed/dumps'),
    })
        .then((results) => {
            console.log(results.stderr);
        });
}
