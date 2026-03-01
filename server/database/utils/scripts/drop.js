import config from '#config';
import util from 'util';
import { exec } from 'child_process';

const execPromise = util.promisify(exec);

export default function drop() {
    let command = `mongosh "${config.mongoURI}" --eval 'db.dropDatabase()'`;
    return execPromise(command, { cwd: config.resolveDB('seed/') })
        .then((result) => {
            console.log('---- dropping db ----\n');
            console.log(result.stdout);
            console.log('---- db dropped ----\n');
        });
}
