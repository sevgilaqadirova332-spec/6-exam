import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
export class Category extends Model {
    id;
    title;
    imageUrl;
    adminId;
}
Category.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    imageUrl: {
        type: DataTypes.STRING,
        allowNull: false,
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
    tableName: "categories",
    timestamps: true,
    sequelize,
});
//# sourceMappingURL=category.models.js.map