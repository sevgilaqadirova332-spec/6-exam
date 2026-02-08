import Joi, {} from "joi";
// buy product
export const buyProductValidator = async (data) => Joi.object({
    quantity: Joi.number().integer().min(1).required(),
    paymentMethod: Joi.string().trim().required(),
    adress: Joi.string().trim().required(),
}).validate(data, { abortEarly: false });
// update  adress product
export const updateAdressOrderProductValidator = async (data) => Joi.object({
    adress: Joi.string().trim().min(10).required(),
}).validate(data, { abortEarly: false });
// update  payment method product
export const updatePaymentMethodOrderProductValidator = async (data) => Joi.object({
    paymentMethod: Joi.string().trim().required(),
}).validate(data, { abortEarly: false });
//# sourceMappingURL=order-product.validation.js.map