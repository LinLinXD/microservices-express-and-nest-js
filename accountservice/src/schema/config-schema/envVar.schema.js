import Joi from "joi";

const envVarSchema = Joi.object().keys({
    PORT: Joi.number().default(3000),
    MONGODB_URL: Joi.string().required().description('Mongo DB url'),
    ACCOUNT_EXCHANGE: Joi.string().required().description('Account exchange name')
}).unknown();

export default envVarSchema