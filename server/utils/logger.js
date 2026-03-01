import chalk from 'chalk'

const cssColors = {
    lime: '#00FF00', magenta: '#FF00FF', cyan: '#00FFFF',
    yellow: '#FFFF00', red: '#FF0000', green: '#008000',
    blue: '#0000FF', orange: '#FFA500', gold: '#FFD700',
    tomato: '#FF6347', crimson: '#DC143C', mediumorchid: '#BA55D3',
}

// chalk v5 dropped chalk.keyword() — this polyfills it via chalk.hex()
chalk.keyword = (name) => chalk.hex(cssColors[name] || name)

export default function getLogger(prefix, color) {
    const start = `--(${chalk.keyword(color).bold(prefix)})-- `
    const finish = ` ----`

    return function logger(message) {
        console.log(start + message + finish)
    }
}