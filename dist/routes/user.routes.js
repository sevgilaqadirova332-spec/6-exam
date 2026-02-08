import { Router } from "express";
import { authorization } from "../middleware/authorization.js";
import { changeAdress, changeBirthYear, changeEmail, changePassword, changeUsername, changeUserpic, getProfile, } from "../controller/user.ctr.js";
import { upload } from "../utils/multer.js";
import { changeAdressValidatorMiddleware, changeBirthYearValidatorMiddleware, changeEmailValidatorMiddleware, changePasswordValidatorMiddleware, changeUsernameValidatorMiddleware, } from "../middleware/user-validation.middleware.js";
const userRouter = Router();
userRouter.get("/get_profile", authorization, getProfile);
userRouter.patch("/change_username", authorization, changeUsernameValidatorMiddleware, changeUsername);
userRouter.patch("/change_birth_year", authorization, changeBirthYearValidatorMiddleware, changeBirthYear);
userRouter.patch("/change_password", authorization, changePasswordValidatorMiddleware, changePassword);
userRouter.patch("/change_email", authorization, changeEmailValidatorMiddleware, changeEmail);
userRouter.patch("/change_userpic", authorization, upload.single("userpic"), changeUserpic);
userRouter.patch("/change_adress", authorization, changeAdressValidatorMiddleware, changeAdress);
export default userRouter;
//# sourceMappingURL=user.routes.js.map