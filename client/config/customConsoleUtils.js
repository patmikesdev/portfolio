// CURRENTLY ASSUMES PROCESS.STDOUT IS A TTY, will break otherwise

const chalk = require('chalk')
const bfj = require('bfj')
const path = require('path')
const fs = require('fs')

function createLogger(prefix, color) {

    const start = `--(${chalk.keyword(color).bold(prefix)})-- `
    const finish = ` ----`

    return function logger(message, color, unbold) {
        if (!color) {
            console.log(start + message + finish)
        }
        else if (!unbold) {
            //defaults to bold chalk messages
            console.log(start + chalk.keyword(color).bold(message) + finish)
        }
        else {
            console.log(start + chalk.keyword(color)(message) + finish)
        }
    }
}

function errorLogger(err, logger, logPath) {
    if (err.message.startsWith('[eslint]')) {
        logger(`${chalk.keyword('gold').bold('ESLint Error')}`)
        let lines = err.message.split('\n');
        err.moduleName = lines[1];
        let pieces = lines[2].split(/\u001b\[[\d]*m/);
        err.loc = pieces[1]
        err.message = pieces[2].trim();
    }
    else {
        logger(chalk.keyword('crimson').bold('Webpack Compilation Error'))
        err.details = err.details ?.split('\n ');
        err.stack = err.stack ?.split('\n ');
        logger(`    (${chalk.keyword('crimson').bold(`Details printed @`)} ${chalk.keyword('salmon').bold('./' + path.relative('', logPath))})`)
        //hacky way of stripping of ugly stack dump
        let annoyingStack = err.message.indexOf(' at '); 
        if(annoyingStack !== -1) err.message = err.message.slice(0, annoyingStack)
        bfj.write(logPath, err, { space: 4 })
            .catch(e => {
                if (e.code === 'ENOENT') {
                    //sometimes build/devBuild/ may not exist, bfj doesn't know how to deal with it ... -_-
                    fs.mkdirSync(path.dirname(logPath))
                    return bfj.write(logPath, err, { space: 4 })
                }
            })
    }
    logger(`${chalk.keyword('crimson').bold('moduleName: ▶︎ ')} ${chalk.keyword('tomato').bold(`${err.moduleName}`)}`)
    logger(`${chalk.keyword('crimson').bold('loc: ▶︎ ')} ${chalk.keyword('tomato').bold(`${err.loc}`)} (may not be exact, trouble with sourceMap?)`)
    logger(`${chalk.keyword('crimson').bold('message: ▶︎ ')} ${chalk.keyword('tomato').bold(`${err.message}`)}`)
    return err
}

function warningLogger(warning, logger) {
    if (warning.message.startsWith('[eslint]')) {
        let lines = warning.message.trim().split('\n');
        lines.shift() //[eslint]
        logger(`${chalk.keyword('yellow').bold('moduleName: ▶︎ ')} ${chalk.keyword('tomato').bold(`${lines.shift()}`)}`)
        for (let line of lines) {
            logger(`${chalk.keyword('gold').bold('ESLint warning')}`)
            let pieces = line.trim().split(/\u001b\[[\d]*m/).filter(s => s)
            logger(`  ${chalk.keyword('yellow').bold('-loc: ▶︎ ')} ${chalk.keyword('tomato').bold(`${pieces[0].trim()}`)}`)
            logger(`  ${chalk.keyword('yellow').bold('-rule: ▶︎ ')} ${chalk.keyword('tomato').bold(`${pieces[2].trim()}`)}`)
            logger(`  ${chalk.keyword('yellow').bold('-message: ▶︎ ')} ${chalk.keyword('tomato').bold(`${pieces[1].trim()}`)}`)
        }
    }
    else {
        logger(chalk.keyword('gold').bold('Webpack Compilation warning'))
        //haven't tested this yet
        warning.details = warning.details.split('\n ')
        warning.stack = warning.stack.split('\n ')
        logger(`${chalk.keyword('yellow').bold('moduleName: ▶︎ ')} ${chalk.keyword('tomato').bold(`${warning.moduleName}`)}`)
        logger(`${chalk.keyword('yellow').bold('loc: ▶︎ ')} ${chalk.keyword('tomato').bold(`${warning.loc}`)}`)
        logger(`${chalk.keyword('yellow').bold('message: ▶︎ ')} ${chalk.keyword('tomato').bold(`${warning.message}`)}`)
    }
}

function clearConsole() {
    //I wanted different functionality where it starts logging at the top of the console again, but history is still scrollable if I want it upwards
    let rowString = ''
    for (let r = 0; r < process.stdout.getWindowSize()[1]; r++) {
        rowString += '\n'
    }
    process.stdout.write(rowString)  //print as many newline characters as the terminal has available, reset cursor to Home position
    process.stdout.write('\x1B[H');
    process.stdout.clearScreenDown(); //not sure this does anything more
}

module.exports = {
    createLogger,
    errorLogger,
    warningLogger,
    clearConsole
}