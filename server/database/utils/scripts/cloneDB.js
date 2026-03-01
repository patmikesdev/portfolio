import config from '#config';
import util from 'util';
import { exec } from 'child_process';

const execPromise = util.promisify(exec);

export default async function clone(fileArg, srcDB, targetDB) {
    console.log('clone', fileArg, srcDB, targetDB)
    let command = `mongorestore --uri "${config.mongoURI}" --drop --nsInclude '${srcDB}.*' --nsFrom '${srcDB}.$collxn$' --nsTo '${targetDB}.$collxn$' ./${fileArg} `;
    await execSeed().then((results) => {
        console.log(results.stderr);
    });

    function execSeed() {
        return execPromise(command, {
            cwd: config.resolveDB('seed/dumps'),
        });
    }
}
