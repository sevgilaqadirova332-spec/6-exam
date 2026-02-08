import { buyProductValidator, updateAdressOrderProductValidator, updatePaymentMethodOrderProductValidator, } from "../validator/order-product.validation.js";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
// buy product
export const buyProductValidatorMiddleware = async (req, res, next) => {
    try {
        const result = await buyProductValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
// update adress order product validator
export const updateAdressOrderProductValidatorMiddleware = async (req, res, next) => {
    try {
        const result = await updateAdressOrderProductValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
// update payment method validator
export const updatePaymentMethodOrderProductValidatorMiddleware = async (req, res, next) => {
    try {
        const result = await updatePaymentMethodOrderProductValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
//# sourceMappingURL=order-product.validation.middleware.js.map