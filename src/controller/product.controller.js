import { globalError } from "shokhijakhon-error-handler";
import { ProductModel, CategoryModel, SpecificationModel } from "../models/index.js";

export default {
    async CREATE(req, res) {
        try {
            const payload = req.body;
            const product = await ProductModel.create(payload);
            return res.status(201).json(product);
        } catch (err) {
            return globalError(err, res);
        }
    },
    async READ_ALL(req, res) {
        try {
            const products = await ProductModel.findAll({
                include: [CategoryModel, SpecificationModel]
            });
            return res.json(products);
        } catch (err) {
            return globalError(err, res);
        }
    },
    async READ_ONE(req, res) {
        try {
            const { id } = req.params;
            const product = await ProductModel.findByPk(id, { include: [CategoryModel, SpecificationModel] });
            if (!product) return res.status(404).json({ message: "Product not found" });
            return res.json(product);
        } catch (err) {
            return globalError(err, res);
        }
    },
    async UPDATE(req, res) {
        try {
            const { id } = req.params;
            const payload = req.body;
            await ProductModel.update(payload, { where: { id } });
            const product = await ProductModel.findByPk(id);
            return res.json(product);
        } catch (err) {
            return globalError(err, res);
        }
    },
    async DELETE(req, res) {
        try {
            const { id } = req.params;
            await ProductModel.destroy({ where: { id } });
            return res.json({ message: "Deleted" });
        } catch (err) {
            return globalError(err, res);
        }
    },
    async PURCHASE(req, res) {
        try {
            const { productId, quantity } = req.body;
            const q = parseInt(quantity) || 1;
            const product = await ProductModel.findByPk(productId);
            if (!product) return res.status(404).json({ message: "Product not found" });
            if (product.stock < q) return res.status(400).json({ message: "Not enough stock" });
            product.stock = product.stock - q;
            await product.save();
            return res.json({ message: "Purchased", remaining: product.stock });
        } catch (err) {
            return globalError(err, res);
        }
    }
}
