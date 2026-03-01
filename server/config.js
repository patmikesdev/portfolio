import { resolve } from 'path'
import { fileURLToPath } from 'url'
import './loadEnv.js'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const dbRoot = resolve(__dirname, 'database')

let config = {
    port: parseInt(process.env.PORT) || 7071,
    mongoURI: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/Portfolio_development',
    resolveDB: (relativePath) => resolve(dbRoot, relativePath),
}

export default config;
