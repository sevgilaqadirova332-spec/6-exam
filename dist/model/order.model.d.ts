import { Model } from "sequelize";
import { PaymentMethod } from "../enum/payment-method.enum.js";
import { OrderStatus } from "../enum/ordrer-status.enum.js";
export declare class OrderProduct extends Model {
    userId: number;
    productId: number;
    quantity: number;
    totalPrice: number;
    paymentMethod: PaymentMethod;
    status: OrderStatus;
    adress: string;
}
//# sourceMappingURL=order.model.d.ts.map