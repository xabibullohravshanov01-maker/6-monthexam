import { DataTypes } from "sequelize";
import { sequelize } from "../../lib/db.service.js";

export const CategoryModel = sequelize.define("Category", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
    timestamps: true,
    tableName: "categories"
});

export default CategoryModel;
