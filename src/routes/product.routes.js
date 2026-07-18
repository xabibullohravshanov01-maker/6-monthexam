import { Router } from "express";
import productController from "../controller/product.controller.js";
import adminAuth from "../middleware/admin.middleware.js";

export const productRouter = Router();

productRouter.post("/", adminAuth, productController.CREATE);
productRouter.get("/", productController.READ_ALL);
productRouter.get("/:id", productController.READ_ONE);
productRouter.put("/:id", adminAuth, productController.UPDATE);
productRouter.delete("/:id", adminAuth, productController.DELETE);
productRouter.post("/purchase", productController.PURCHASE);

export default productRouter;
