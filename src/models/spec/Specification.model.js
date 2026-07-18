import { DataTypes } from "sequelize";
import { sequelize } from "../../lib/db.service.js";

export const SpecificationModel = sequelize.define("Specification", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    technical: {
        type: DataTypes.JSON,
        allowNull: true
    }
}, {
    timestamps: true,
    tableName: "specifications"
});

export default SpecificationModel;
