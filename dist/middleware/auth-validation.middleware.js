import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { RegisterValidator, LoginValidator, VerifyValidator, ResendOTPValidator, ForgotPasswordValidator, } from "../validator/auth.validation.js";
/// register validation
export const RegisterValidatorMiddleware = async (req, res, next) => {
    try {
        const result = await RegisterValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
// login validation
export const LoginValidatorMiddleware = (req, res, next) => {
    try {
        const result = LoginValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
/// verify validation
export const VerifyValidatorMiddleware = (req, res, next) => {
    try {
        const result = VerifyValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
// resend otp validation
export const ResendOTPValidatorMiddleware = (req, res, next) => {
    try {
        const result = ResendOTPValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
/// forgot password validation
export const ForgotPasswordValidatorMiddleware = async (req, res, next) => {
    try {
        const result = await ForgotPasswordValidator(req.body);
        req.body = result.value;
        next();
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
//# sourceMappingURL=auth-validation.middleware.js.map