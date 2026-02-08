import type { Request, Response, NextFunction } from "express";
export declare const RegisterValidatorMiddleware: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const LoginValidatorMiddleware: (req: Request, res: Response, next: NextFunction) => void;
export declare const VerifyValidatorMiddleware: (req: Request, res: Response, next: NextFunction) => void;
export declare const ResendOTPValidatorMiddleware: (req: Request, res: Response, next: NextFunction) => void;
export declare const ForgotPasswordValidatorMiddleware: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=auth-validation.middleware.d.ts.map