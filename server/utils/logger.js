import chalk from 'chalk'

export default function getLogger(prefix, color) {
    const start = `--(${chalk.keyword(color).bold(prefix)})-- `
    const finish = ` ----`

    return function logger(message) {
        console.log(start + message + finish)
    }
}