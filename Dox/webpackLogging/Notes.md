#NEEDS TO BE UPDATED

- I implemented some custom logging utilities to help me understand better what was going on with webpack under the hood

- I didn't really like any of the preset ways webpack had to print out stats (though, to see the stats file printed to JSON, try passing --stats as arg to npm run build --stats)

- Instead, I used their stats object to pull out and sort the info I was interested in. See `scripts/webpack/analyzeBundle.js`
    - ```js
        const chalk = require('chalk')
        const bfj = require("bfj")

        module.exports = logStats; 

        async function logStats(stats, paths) {
            const statsData = stats.toJson({
                preset: 'normal',
                excludeModules: m => /node_modules/.test(m)
            });
            debugger; 
            const { entrypoints, chunks } = statsData;
            let outputData = {
                entrypoints: {},
                chunks: []
            }; 
            console.log(chalk.green.bold('ENTRYPOINTS: '))
            for (let [k, v] of Object.entries(entrypoints)) {
                console.log(chalk`   {green.bold ${k} :} ${v.name}`)
                outputData.entrypoints[k] = v.name; 
            }
            for (let chunk of chunks) {
                let chunkData = {}
                let { auxiliaryFiles, names, children, parents, siblings, id, modules } = chunk;
                console.log(chalk.yellow.bold('CHUNK ID: ') + id)
                chunkData.id = id
                if (names.length > 0) {
                    chunkData.names = names    
                    console.log(chalk.green.bold('  Chunk names: ') + names)
                }
                if (parents.length > 0) {
                    chunkData.parents = parents    
                    console.log(chalk.magenta.bold('  Chunk parents: ') + parents)
                }
                if (siblings.length > 0) {
                    chunkData.siblings = siblings   
                    console.log(chalk.magenta.bold('  Chunk siblings: ') + siblings)
                }
                if (children.length > 0) {
                    chunkData.children = children; 
                    console.log(chalk.magenta.bold('  Children: '))
                    for (let x = 0; x < children.length; x++) {
                        console.log(`    ${x} : ${children[x]} `)
                    }
                }
                modules = modules.filter(el => el.type === 'module')
                if (modules.length > 0) {
                    console.log(chalk.blue.bold('  Chunk modules: '))
                    // modules.sort((a, b) => a.depth - b.depth); //left in in case I want to view modules sorted in debugger; 
                    let modulesByDepth = [];
                    traverseModules(modules, modulesByDepth); //recursive helper function
                    if (modulesByDepth.length > 0) {
                        chunkData.modules = []; 
                        for (let d = 0; d < modulesByDepth.length; d++) {
                            if (!modulesByDepth[d]) continue;
                            chunkData.modules[d] = []
                            console.log(chalk`  {blue.bold Depth ${d}: }`)
                            for (let m of modulesByDepth[d]) {
                                console.log(`    ${m.name}`);
                                chunkData.modules[d].push(m.name)
                            }
                        }
                    }
                }
                outputData.chunks.push(chunkData); 
            }
            return bfj
                .write(paths.appBuild + "/bundle-stats.json", outputData, { space: 4 })
                .then(()=> statsData)
        }

        function traverseModules(startingArray,modulesByDepth) {
            //recursive, sometimes in production, modules had their own modules[] 
            //filter out hidden modules
            modules = startingArray.filter(el => el.type === 'module')
            if (modules.length === 0) return; 
            for (let m of modules) {
                let d = m.depth;
                if (modulesByDepth[d]) modulesByDepth[d].push(m)
                else modulesByDepth[d] = [m];
                if(m.modules) traverseModules(m.modules, modulesByDepth)
            }
        }
    ```

- To integrate this with the CRA scripts, I had to tweak it for development vs. production

- In development, I customized the webpack compiler that got passed to the devServer, by copying the code from `node_modules/react-dev-utils/WebpackDevServerUtils.js` and inserting my logger. This was necessary because if I had just modified the code under the node_modules folder directly, it wasn't getting pushed to git and none of it would have been available outside of this local machine. 
    - ```js
        const chalk = require('chalk');
        const paths = require('../../config/paths')
        //had to change paths of these imports here
        const clearConsole = require(paths.appNodeModules + '/react-dev-utils/clearConsole');
        const formatWebpackMessages = require(paths.appNodeModules + '/react-dev-utils/formatWebpackMessages');
        const logStats = require(paths.webpackLogger)

        const isInteractive = process.stdout.isTTY;

        module.exports = createCompiler

        function createCompiler({
            appName,
            config,
            urls,
            useYarn,
            useTypeScript,
            webpack,
        }) {
            // "Compiler" is a low-level interface to webpack.
            // It lets us listen to some events and provide our own custom messages.
            let compiler;
            try {
                compiler = webpack(config);
            } catch (err) {
                console.log(chalk.red('Failed to compile.'));
                console.log();
                console.log(err.message || err);
                console.log();
                process.exit(1);
            }

            // "invalid" event fires when you have changed a file, and webpack is
            // recompiling a bundle. WebpackDevServer takes care to pause serving the
            // bundle, so if you refresh, it'll wait instead of serving the old one.
            // "invalid" is short for "bundle invalidated", it doesn't imply any errors.
            compiler.hooks.invalid.tap('invalid', () => {
                if (isInteractive) {
                    clearConsole();
                }
                console.log('Compiling...');
            });

            let isFirstCompile = true;


            // "done" event fires when webpack has finished recompiling the bundle.
            // Whether or not you have warnings or errors, you will get this event.
            compiler.hooks.done.tap('done', async stats => {
                if (isInteractive) {
                    clearConsole();
                }

                //MY LOGGING FUNCTION
                statsData = await logStats(stats, paths)
                //RESUME regular CRA code

                const messages = formatWebpackMessages(statsData);

                //rest omitted
                //....
    ```

- In Production, I just modified the code directly in `scripts/react/build.js`. As it wasn't in node_modules, that was all I needed to do. 

    - ```js
        // Create the production build and print the deployment instructions.
        function build(previousFileSizes) {
        console.log("Creating an optimized production build...");

        const compiler = webpack(config);
        return new Promise((resolve, reject) => {
            compiler.run((err, stats) => {
            
                // blah blah blah

            const resolveArgs = {
                stats,
                previousFileSizes,
                warnings: messages.warnings,
            };

            if (writeStatsJson) { //set via including the flag --stats in npm script
                return logStats(stats, paths) //My Custom logger added 
                .then(() => resolve(resolveArgs))
                .catch((error) => reject(new Error(error)));
            }
            return resolve(resolveArgs);
            });
        });
        }
    ```
