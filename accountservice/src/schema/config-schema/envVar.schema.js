import Joi from "joi";

const envVarSchema = Joi.object().keys({
    PORT: Joi.number().default(3000),
    MONGODB_URL: Joi.string().required().description('Mongo DB url'),
}).unknown();

export default envVarSchema