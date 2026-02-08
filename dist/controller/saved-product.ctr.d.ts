import type { NextFunction, Request, Response } from "express";
export declare const saveProduct: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getSavedProducts: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=saved-product.ctr.d.ts.map