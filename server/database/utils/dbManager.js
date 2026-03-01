import inquirer from 'inquirer';
import { execSync } from 'child_process';
import { readdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dumpsDir = resolve(__dirname, '../seed/dumps');

//read names of possible DB backups to use
let backupEntries = readdirSync(dumpsDir, {
    withFileTypes: true,
    encoding: 'utf8',
});
let backups = [];
for (let entry of backupEntries) {
    backups.push(entry.name)
}

let inq = inquirer.createPromptModule();

let questions = [];
let q1 = {};
q1.type = 'list';
q1.name = 'q1';
q1.message = 'Which database do you wish to access?';
q1.choices = [
    {
        name: 'development',
        value: 'development',
    },
    {
        name: 'test',
        value: 'test',
    },
    {
        name: 'production',
        value: 'production',
    },
];
questions.push(q1);

let q2 = {};
q2.type = 'list';
q2.name = 'q2';
q2.message = 'Which operation do you want to perform?';
q2.choices = [
    new inquirer.Separator(`\t---- DB Seeding, Backup operations ----`),
    {name: 'Drop db (erase contents)', value: 'drop'},
    {name: 'Create backup/seed by dumping DB to file', value: 'backup'},
    {name: 'Clone from backup into different DB', value: 'clone'},
    {name: 'Restore from backup/seed', value: 'restore'},
];
q2.pageSize = 12;
questions.push(q2);

//Input for specifying name of backup, default uses current date string
let qNameBackup = {};
qNameBackup.type = 'input';
qNameBackup.name = 'qNameBackup';
(qNameBackup.message = 'What File Name to you want to save the Db Seed under?'),
(qNameBackup.default = (a) => {
    let d = new Date().toISOString();
    return `${a.q1}_DB_Backup_${d}`;
});
qNameBackup.when = (a) => a.q2 === 'backup';
questions.push(qNameBackup);

//Input for selecting which backup you want to use as seed
let qSelectBackup = {};
qSelectBackup.type = 'list';
qSelectBackup.name = 'qSelectBackup';
(qSelectBackup.message = 'Which backup file do you wish to restore/clone from?'),
(qSelectBackup.choices = backups);
qSelectBackup.when = (a) => (a.q2 === 'restore' || a.q2 === 'clone');
questions.push(qSelectBackup);

let qDesignateBackupDB = {};
qDesignateBackupDB.type = 'list';
qDesignateBackupDB.name = 'qDesignateBackupDB';
qDesignateBackupDB.message = 'Which DB are you trying to restore from?',
qDesignateBackupDB.choices = [
        {
            name: 'development',
            value: 'development',
        },
        {
            name: 'test',
            value: 'test',
        },
        {
            name: 'production',
            value: 'production',
        },
    ];
qDesignateBackupDB.when = (a) => a.q2 === 'clone';
questions.push(qDesignateBackupDB);

let q3 = {};
q3.type = 'confirm';
q3.name = 'q3';
q3.message = 'Confirm this is what you want';
q3.default = false;
questions.push(q3);

inq(questions).then((answers) => {
    if (!answers.q3) {
        return;
    }

    let args = [answers.q2];
    if (answers.qNameBackup) {
        args.push(answers.qNameBackup);
    } else if (answers.qSelectBackup) {
        args.push(answers.qSelectBackup);
        if (answers.q2 === 'clone') {
            args.push(`Portfolio_${answers.qDesignateBackupDB}`, `Portfolio_${answers.q1}`);
        }
    }

    let command = `NODE_ENV=${answers.q1} node "${resolve(__dirname, 'operator.js')}" ${args.join(' ')}`;
    execSync(command, {stdio: 'inherit'});
});
