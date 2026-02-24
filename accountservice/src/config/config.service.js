import dotenv from 'dotenv';
import envVarSchema from '../schema/config-schema/envVar.schema.js';

export class ConfigService {
    constructor(configPath) {
        dotenv.config({path: configPath })
        this.env = process.env
    }

    getEnv(){
        const {value: envVars, error} = envVarSchema.validate(this.env)

        if(error){
            throw new Error(`Config validation error: ${error.message}`)
        }

        return envVars  
    }
}