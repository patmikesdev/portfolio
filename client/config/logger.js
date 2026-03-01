//duplicated version from server/utils, using CJS to work w/ CRA scripts
const chalk = require('chalk')

module.exports = function getLogger(prefix, color) {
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