
const joi = require("joi");
/*name,description,image*/ 
const AddProductValidation = joi.object({
    name:joi.string().required(),
    description:joi.string().required(),
    image:joi.string().required(),
    categoryId: joi.string().required()
});

module.exports = AddProductValidation;