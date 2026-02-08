import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { CreateProductValidator, UpdateProductValidator, } from "../validator/product.validation.js";
// create product
export const CreateProductValidatorMiddleware = async (req, res, next) => {
    try {
        const result = await CreateProductValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
// update product
export const UpdateProductValidatorMiddleware = async (req, res, next) => {
    try {
        const result = await UpdateProductValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
//# sourceMappingURL=product-validation.middleware.js.map