const chalk =require('chalk')
const bfj =require('bfj')
const path = require('path')
const fs = require('fs')

module.exports = async function logStats(statsData, logPath, printBundleTrace) {
    let customOutput = recorder(statsData, printBundleTrace)
    bfj.write(logPath, customOutput, { space: 4 })
        .catch(e => {
            if (e.code === 'ENOENT') {
                //sometimes build/devBuild/ may not exist, bfj doesn't know how to deal with it ... -_-
                fs.mkdirSync(path.dirname(logPath), { recursive: true })
                return bfj.write(logPath, customOutput, { space: 4 })
            }
    })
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

function recorder(statsData, printBundleTrace) {
    // const statsData = stats.toJson({
    //     preset: 'normal',
    //     excludeModules: m => /node_modules/.test(m)
    // });
    const { entrypoints, chunks, errors, warnings } = statsData;
    let outputData = {
        entrypoints: {},
        chunks: []
    };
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
    return outputData;
}