import type { NextFunction, Request, Response } from "express";
export declare const buyPoduct: (req: Request, res: Response, next: NextFunction) => Promise<Response | void>;
export declare const getAllOrders: (req: Request, res: Response, next: NextFunction) => Promise<Response | void>;
export declare const cancelOrderProduct: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deliveredProduct: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateAdressOrderProduct: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updatePaymentMethodOrderProduct: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=order-product.ctr.d.ts.map