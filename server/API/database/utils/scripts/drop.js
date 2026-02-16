import config from '#API_Config';
import util from 'util';
import {exec} from 'child_process';

const execPromise = util.promisify(exec);

let command3 = `mongo ${config.dbURL} --eval 'db.dropDatabase()'`;

export default function drop() {
    return execPromise(command3, {cwd: config.resolveDB('seed/')}) //drop the db
        .then((result) => {
            console.log('---- dropping db ----\n');
            console.log(result.stdout);
            console.log('---- db dropped ----\n');
        });
}
