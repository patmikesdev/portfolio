import backup from './scripts/backup.js';
import drop from './scripts/drop.js';
import restore from './scripts/restore.js';
import cloneDB from './scripts/cloneDB.js';

switch (process.argv[2]) {
case 'drop':
    drop();
    break;
case 'backup':
    backup(process.argv[3]);
    break;
case 'restore':
    restore(process.argv[3]);
    break;
case 'clone':
    cloneDB(process.argv[3], process.argv[4], process.argv[5])
    break;
}
