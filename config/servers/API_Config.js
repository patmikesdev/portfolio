import { realpathSync } from 'fs';
import { resolve } from 'path'

//populate process.env
import '#env'

const dbRoot = resolve(realpathSync(process.cwd()), 'server/API/database');

let api_Config = {
    port: parseInt(process.env.API_SERVER_PORT) || 7071,
    dbHost: process.env.DB_HOST || "127.0.0.1",
    dbPort: process.env.DB_PORT || "24242",
    db: (process.env.DB_NAME || `Portfolio_${process.env.NODE_ENV}`) || "Portfolio_development",
    mongodPath: process.env.MONGOD_PATH || '/usr/local/mongodb/bin/mongod',
    dbPath: process.env.DB_PATH || resolve(dbRoot, '.mongo'),
    resolveDB: (relativePath) => resolve(dbRoot, relativePath), //original code was written with different file structure, this adapts to newer structure (particularly relationship of process.cwd and everything else)
}
api_Config.dbURL = `mongodb://${api_Config.dbHost}:${api_Config.dbPort}/${api_Config.db}`

export default api_Config; 