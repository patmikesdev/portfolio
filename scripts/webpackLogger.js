import chalk from 'chalk'
import bfj from 'bfj'
import path from 'path'

export default async function logStats(results, logPath, printBundleTrace) {
    if (Array.isArray(results.stats)) { //holdover from when I was using multiple configurations
        let allOutputData = []
        let CRA_expectedFormat = []
        for (let result of results.stats) {
            let [customOutput, CRA_formatted] = recorder(result, printBundleTrace)
            allOutputData.push(customOutput)
            CRA_expectedFormat.push(CRA_formatted)
        }
        return bfj
            .write(logPath, allOutputData, { space: 4 })
            .then(() => CRA_expectedFormat)
    }
    else {
        let [customOutput, CRA_formatted, errors] = recorder(results, printBundleTrace, logPath)
        return bfj
            .write(logPath, customOutput, { space: 4 })
            .then(() => {
                if(errors) throw new Error('Webpack Compilation Error') //gets caught in webpackDevMW
                return CRA_formatted
            })
    }
}

function traverseModules(startingArray, modulesByDepth) {
    //recursive, sometimes in production, modules had their own modules[] 
    //filter out hidden modules
    let modules = startingArray.filter(el => el.type === 'module')
    if (modules.length === 0) return;
    for (let m of modules) {
        let d = m.depth;
        if (modulesByDepth[d]) modulesByDepth[d].push(m)
        else modulesByDepth[d] = [m];
        if (m.modules) traverseModules(m.modules, modulesByDepth)
    }
}

function recorder(stats, printBundleTrace, logPath, ) {
    const statsData = stats.toJson({
        preset: 'normal',
        excludeModules: m => /node_modules/.test(m)
    });
    const { entrypoints, chunks, errors, warnings } = statsData;
    let outputData = {
        entrypoints: {},
        chunks: []
    };
    // debugger; 
    if (errors.length > 0) {
        for (let err of errors) {
            if (err.message.startsWith('[eslint]')) {
                console.log('---- ', chalk.keyword('gold').bold('ESLint Error'), ' ----')
                let lines = err.message.split('\n'); 
                err.moduleName = lines[1]; 
                let pieces = lines[2].split(/\u001b\[[\d]*m/); 
                err.loc = pieces[1]
                err.message = pieces[2].trim(); 
            }
            else {
                console.log('---- ', chalk.keyword('crimson').bold('Webpack Compilation Error'), ' ----')
                err.details = err.details.split('\n ')
                err.stack = err.stack.split('\n ')
            }
            console.log('   ---', chalk.keyword('crimson').bold('moduleName: ▶︎ '), chalk.keyword('tomato').bold(`${err.moduleName}`), ' ----')
            console.log('   ---', chalk.keyword('crimson').bold('loc: ▶︎ '), chalk.keyword('tomato').bold(`${err.loc}`), ' ----')
            console.log('   ---', chalk.keyword('crimson').bold('message: ▶︎ '), chalk.keyword('tomato').bold(`${err.message}`), ' ----')
        }
        return [errors, statsData, true]
    }
    else {
        
        if (printBundleTrace) console.log(chalk.green.bold('ENTRYPOINTS: '))
        for (let [k, v] of Object.entries(entrypoints)) {
            if (printBundleTrace) console.log(chalk`   {green.bold ${k} :} ${v.name}`)
            outputData.entrypoints[k] = v.name;
        }
        for (let chunk of chunks) {
            let chunkData = {}
            let { auxiliaryFiles, names, children, parents, siblings, id, modules } = chunk;
            if (printBundleTrace) console.log(chalk.yellow.bold('CHUNK ID: ') + id)
            chunkData.id = id
            if (names.length > 0) {
                chunkData.names = names
                if (printBundleTrace) console.log(chalk.green.bold('  Chunk names: ') + names)
            }
            if (parents.length > 0) {
                chunkData.parents = parents
                if (printBundleTrace) console.log(chalk.magenta.bold('  Chunk parents: ') + parents)
            }
            if (siblings.length > 0) {
                chunkData.siblings = siblings
                if (printBundleTrace) console.log(chalk.magenta.bold('  Chunk siblings: ') + siblings)
            }
            if (children.length > 0) {
                chunkData.children = children;
                if (printBundleTrace) console.log(chalk.magenta.bold('  Children: '))
                for (let x = 0; x < children.length; x++) {
                    if (printBundleTrace) console.log(`    ${x} : ${children[x]} `)
                }
            }
            // if (printBundleTrace) console.log(chalk.blue.bold('  Chunk auxFiles: '))
            // let max = auxiliaryFiles.length > 8 ? 8 : auxiliaryFiles.length;  
            // for (let x = 0; x < max; x++){
                //   if (printBundleTrace) console.log('  ' + chalk.blue(`${x}: `) + auxiliaryFiles[x])
                // }
                // modules = modules.filter(el => typeof el.depth === 'number')
                modules = modules.filter(el => el.type === 'module')
                if (modules.length > 0) {
                    if (printBundleTrace) console.log(chalk.blue.bold('  Chunk modules: '))
                    modules.sort((a, b) => a.depth - b.depth); //left in in case I want to view modules sorted in debugger; 
                    let modulesByDepth = [];
                    traverseModules(modules, modulesByDepth); //recursive helper function
                    if (modulesByDepth.length > 0) {
                        chunkData.modules = [];
                        for (let d = 0; d < modulesByDepth.length; d++) {
                            if (!modulesByDepth[d]) continue;
                            chunkData.modules[d] = []
                            if (printBundleTrace) console.log(chalk`  {blue.bold Depth ${d}: }`)
                            for (let m of modulesByDepth[d]) {
                                if (printBundleTrace) console.log(`    ${m.name}`);
                                chunkData.modules[d].push(m.name)
                            }
                        }
                    }
                }
                outputData.chunks.push(chunkData);
            }
            return [outputData, statsData]
        }
    }