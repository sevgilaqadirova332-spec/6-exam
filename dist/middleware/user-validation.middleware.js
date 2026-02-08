import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { changeUsernameValidator, changeBirthYearValidator, changePasswordValidator, changeEmailValidator, changeAdressValidator, } from "../validator/user.validation.js";
export const changeUsernameValidatorMiddleware = async (req, res, next) => {
    try {
        req.body = await changeUsernameValidator(req.body);
        next();
    }
    catch (error) {
        next(CustomErrorHandler.BadRequest(error.message));
    }
};
export const changeBirthYearValidatorMiddleware = async (req, res, next) => {
    try {
        req.body = await changeBirthYearValidator(req.body);
        next();
    }
    catch (error) {
        next(CustomErrorHandler.BadRequest(error.message));
    }
};
export const changePasswordValidatorMiddleware = async (req, res, next) => {
    try {
        req.body = await changePasswordValidator(req.body);
        next();
    }
    catch (error) {
        next(CustomErrorHandler.BadRequest(error.message));
    }
};
export const changeEmailValidatorMiddleware = async (req, res, next) => {
    try {
        req.body = await changeEmailValidator(req.body);
        next();
    }
    catch (error) {
        next(CustomErrorHandler.BadRequest(error.message));
    }
};
export const changeAdressValidatorMiddleware = async (req, res, next) => {
    try {
        req.body = await changeAdressValidator(req.body);
        next();
    }
    catch (error) {
        next(CustomErrorHandler.BadRequest(error.message));
    }
};
//# sourceMappingURL=user-validation.middleware.js.map