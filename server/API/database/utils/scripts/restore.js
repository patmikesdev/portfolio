import config from '#API_Config';
import util from 'util';
import {exec} from 'child_process';

const execPromise = util.promisify(exec);

export default async function restore(fileArg) {
    let command = `mongorestore --uri ${config.dbURL} --drop ./${fileArg} `;
    await execSeed().then((results) => {
        console.log(results.stderr);
    });

    function execSeed() {
        return execPromise(command, {
            cwd: config.resolveDB('seed/dumps'),
        });
    }
}
