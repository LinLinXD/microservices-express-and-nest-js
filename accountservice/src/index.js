import {connect, disconnect} from './db/db.js'
import { ConfigService } from './config/config.service.js';
import app from './app.js';
import path from 'node:path'
import { fileURLToPath } from 'node:url';
import startConsumers from './rabbitmq/start-consumers.js';

const bootstrap = async () => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    const configPath = path.join(__dirname, '../configs/.env')

    const configService = new ConfigService(configPath)
    let port = configService.getEnv().PORT;
    const mongodb_url = configService.getEnv().MONGODB_URL;

    const server = app.listen(port, () => {
        console.log('App running in port ' + port)
    })


    await connect(mongodb_url)

    await startConsumers(configService)


    const closeServer = () => {
        disconnect()
        if(server){
            server.close(() => {
                console.error("server closed")
                process.exit(1)
            })
        }

        process.exit(1) 
    }

    const unexpectedError = (error) => {
        console.error('There was an unexpected error ' + error)
        closeServer()
    }

    process.on('uncaughtException', unexpectedError)
    process.on('unhandledRejection', unexpectedError)
}

await bootstrap() 