import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
import { CustomErrorHandler } from "./custom-error-handler.js";
export const sendMessage = async (email, code) => {
    if (!process.env.APP_KEY) {
        throw CustomErrorHandler.BadRequest("APP_KEY is not defined in .env");
    }
    try {
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: {
                user: "qadirovasebgila@gmail.com",
                pass: process.env.APP_KEY,
            },
        });
        return await transporter.sendMail({
            from: "qadirovasebgila@gmail.com",
            to: email,
            subject: "verification code",
            text: "|||||",
            html: `<h1><b>${code}</b></h1><br><h3><b> verify</b></h3>`,
        });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw CustomErrorHandler.BadRequest(message);
    }
};
//# sourceMappingURL=email-sender.js.map