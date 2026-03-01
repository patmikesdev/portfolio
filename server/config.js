import './loadEnv.js'

let config = {
    port: parseInt(process.env.PORT) || 7071,
    mongoURI: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/Portfolio_development',
}

export default config;
