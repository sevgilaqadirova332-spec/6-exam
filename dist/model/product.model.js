import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
export class Product extends Model {
    id;
    title;
    price;
    quantity;
    description;
    imageOneUrl;
    imageTwoUrl;
    imageThreeUrl;
    imageFourUrl;
    categoryId;
    adminId;
}
Product.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
    },
    description: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    imageOneUrl: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    imageTwoUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    imageThreeUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    imageFourUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "categories",
            key: "id",
        },
    },
    adminId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "users",
            key: "id",
        },
    },
}, {
    tableName: "products",
    timestamps: true,
    sequelize,
});
//# sourceMappingURL=product.model.js.map