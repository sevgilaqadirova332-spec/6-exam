import { Router } from "express";
import { authorization } from "../middleware/authorization.js";
import { getSavedProducts, saveProduct } from "../controller/saved-product.ctr.js";
const saveProductRouter = Router();
saveProductRouter.get("/save_or_unsave_product/:id", authorization, saveProduct);
saveProductRouter.get("/get_saved_products", authorization, getSavedProducts);
export default saveProductRouter;
//# sourceMappingURL=save-product.routes.js.map