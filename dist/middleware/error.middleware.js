import { CustomErrorHandler } from "../utils/custom-error-handler.js";
export const errorHandler = (err, req, res, next) => {
    try {
        if (err instanceof CustomErrorHandler) {
            return res
                .status(err.status)
                .json({ message: err.message, error: err.errors });
        }
        if (err.name === "ValidationError") {
            const errorMessages = err.message.split(",");
            return res.status(400).json({ message: errorMessages });
        }
        if (err.code === 11000) {
            return res.status(409).json({
                message: "Duplicate field value",
                fields: Object.keys(err.keyValue),
            });
        }
        return res.status(500).json({ message: err.message });
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
//# sourceMappingURL=error.middleware.js.map