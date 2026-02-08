import { Model } from "sequelize";
export declare class Product extends Model {
    id: number;
    title: string;
    price: number;
    quantity: number;
    description: string | null;
    imageOneUrl: string;
    imageTwoUrl?: string;
    imageThreeUrl?: string;
    imageFourUrl?: string;
    categoryId: number;
    adminId: number;
}
//# sourceMappingURL=product.model.d.ts.map