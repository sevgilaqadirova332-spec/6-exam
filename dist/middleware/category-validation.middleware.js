import { CreateCategoryValidator, UpdateCategoryValidator, } from "../validator/category.validation.js";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
// create category
export const CreateCategoryValidatorMiddleware = async (req, res, next) => {
    try {
        const result = await CreateCategoryValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
// update category
export const UpdateCategoryValidatorMiddleware = async (req, res, next) => {
    try {
        const result = await UpdateCategoryValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
//# sourceMappingURL=category-validation.middleware.js.map