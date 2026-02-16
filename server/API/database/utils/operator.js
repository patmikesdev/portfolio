//BROKEN, HAVE TO REFACTOR TO UTILIZE MY config/env/.env ETC.

import backup from './scripts/backup.js';
import drop from './scripts/drop.js';
import restore from './scripts/restore.js';
import cloneDB from './scripts/cloneDB.js';
// import build from './scripts/initialBuild.js';
// import backupCollections from './scripts/backupCollections.js';
// import restoreCollections from './scripts/restoreCollections.js';
import {
    spawnDaemon,
    killDaemon,
    shell,
    clearLogs,
    checkDaemon,
} from '#dbDaemon';

switch (process.argv[2]) {
case 'drop':
    drop();
    break;
    // case 'initialBuild':
    //     build();
    //     break;
case 'backup':
    backup(process.argv[3]);
    break;
// case 'backupCollections':
//     backupCollections();
//     break;
case 'restore':
    restore(process.argv[3]);
    break;
case 'clone':
    cloneDB(process.argv[3], process.argv[4], process.argv[5])
    break;
// case 'restoreCollections':
//     restoreCollections();
//     break;
// case 'fullReSeed':
//     drop().then(build).then(backup);
//     break;
case 'launchDaemon':
    spawnDaemon();
    break;
case 'killDaemon':
    killDaemon();
    break;
case 'checkDaemon':
    checkDaemon();
    break;
case 'shell':
    shell();
    console.log(`---- Mongo Shell Exited ----`);
    break;
case 'clearLogs':
    clearLogs();
    break;
}
