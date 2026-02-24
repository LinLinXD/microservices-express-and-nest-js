import Joi from 'joi'

const take = (object, keys) => {
    return Object.assign({}, ...keys
        .filter(key => object.hasOwnProperty(key))
        .map(key => ({ [key]: object[key]})
    ))
}

const validate = (schema) => (req, res, next) => {
    const selectedSchema = take(schema, ['body', 'params', 'query']);

    const objectToValidate = take(req, Object.keys(selectedSchema));


    const {value, error} = Joi.compile(selectedSchema).prefs({errors: {label: 'key'}, abortEarly: false}).validate(objectToValidate);

    if(error){
        const errorMsg = error.details.map(d => d.message).join(',')

        return res.status(400).json({success: false, message: errorMsg})
    }

    Object.assign(req, value)
    next();
}

export default validate