import config from '#config';
import util from 'util';
import { exec } from 'child_process';
import { readdirSync } from 'fs';
import { resolve } from 'path';

const execPromise = util.promisify(exec);

export default async function restore(fileArg) {
    // The dump directory contains a subdirectory named after the source DB (e.g. Portfolio_development).
    // When restoring with --uri (which specifies the target DB), we need to point at that inner directory.
    const dumpDir = config.resolveDB(`seed/dumps/${fileArg}`);
    const subdirs = readdirSync(dumpDir, { withFileTypes: true }).filter(d => d.isDirectory());
    const innerDir = subdirs.length === 1 ? `${fileArg}/${subdirs[0].name}` : fileArg;

    let command = `mongorestore --uri "${config.mongoURI}" --drop "./${innerDir}"`;
    await execSeed().then((results) => {
        console.log(results.stderr);
    });

    function execSeed() {
        return execPromise(command, {
            cwd: config.resolveDB('seed/dumps'),
        });
    }
}
