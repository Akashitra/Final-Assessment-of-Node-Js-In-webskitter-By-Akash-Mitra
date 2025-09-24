
const { name } = require("ejs");
const joi = require("joi");
/*name,description,image*/ 
const EditProductValidation = joi.object({
    name:joi.string().required(),
    description:joi.string().required(),
    image:joi.string().required()
});

module.exports = EditProductValidation;