import { Router } from "express";
import { RegisterValidatorMiddleware, LoginValidatorMiddleware, VerifyValidatorMiddleware, ResendOTPValidatorMiddleware, ForgotPasswordValidatorMiddleware, } from "../middleware/auth-validation.middleware.js";
import { authorization } from "../middleware/authorization.js";
import { forgotPassword, login, logout, register, resendOTP, verify } from "../controller/auth.ctr.js";
const authRouter = Router();
authRouter.post("/register", RegisterValidatorMiddleware, register);
authRouter.post("/login", LoginValidatorMiddleware, login);
authRouter.post("/verify", VerifyValidatorMiddleware, verify);
authRouter.post("/resend_otp", ResendOTPValidatorMiddleware, resendOTP);
authRouter.post("/forgot_password", ForgotPasswordValidatorMiddleware, forgotPassword);
authRouter.get("/logout", authorization, logout);
export default authRouter;
//# sourceMappingURL=auth.routes.js.map