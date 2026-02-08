import { Router } from "express";
import { buyPoduct, cancelOrderProduct, deliveredProduct, getAllOrders, updateAdressOrderProduct, updatePaymentMethodOrderProduct, } from "../controller/order-product.ctr.js";
import { buyProductValidatorMiddleware, updateAdressOrderProductValidatorMiddleware, updatePaymentMethodOrderProductValidatorMiddleware, } from "../middleware/order-product.validation.middleware.js";
const orderProductRouter = Router();
orderProductRouter.get("/get_all_orders", getAllOrders);
orderProductRouter.patch("/delivered/:id", deliveredProduct);
orderProductRouter.post("/buy_product/:id", buyProductValidatorMiddleware, buyPoduct);
orderProductRouter.patch("/cancel_order/:id", cancelOrderProduct);
orderProductRouter.patch("/update_adress/:id", updateAdressOrderProductValidatorMiddleware, updateAdressOrderProduct);
orderProductRouter.patch("/update_payment_method/:id", updatePaymentMethodOrderProductValidatorMiddleware, updatePaymentMethodOrderProduct);
export default orderProductRouter;
//# sourceMappingURL=order-product.routes.js.map