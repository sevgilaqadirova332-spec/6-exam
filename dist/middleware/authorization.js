import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import dotenv from "dotenv";
dotenv.config();
export const authorization = (req, res, next) => {
    try {
        const token = req.cookies?.access_token;
        if (!token)
            throw CustomErrorHandler.UnAuthorized("access token not found");
        const decoded = jwt.verify(token, process.env.ACCESS_SECRET_KEY);
        req.user = decoded;
        next();
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error("Authorization error: " + message);
        next(error);
    }
};
//# sourceMappingURL=authorization.js.map