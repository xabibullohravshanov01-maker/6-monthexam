import { UserModel } from "./user/User.model.js";
import ProductModel from "./product/Product.model.js";
import CategoryModel from "./category/Category.model.js";
import SpecificationModel from "./spec/Specification.model.js";

// Associations
CategoryModel.hasMany(ProductModel, { foreignKey: "categoryId" });
ProductModel.belongsTo(CategoryModel, { foreignKey: "categoryId" });

ProductModel.hasOne(SpecificationModel, { foreignKey: "productId" });
SpecificationModel.belongsTo(ProductModel, { foreignKey: "productId" });

export { UserModel, ProductModel, CategoryModel, SpecificationModel }