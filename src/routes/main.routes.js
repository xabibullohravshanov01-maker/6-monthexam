import { Router } from "express";
import { authRouter } from "./auth.routes.js";
import productRouter from "./product.routes.js";
import { checkTokenGuard } from "../guards/check.token.guard.js";
import { checkAdminGuard } from "../guards/check.admin.guard.js";

export const mainRouter = Router();

mainRouter.use("/auth", authRouter);
mainRouter.use("/products", productRouter);

mainRouter.use(checkTokenGuard)

mainRouter.get("/categories", checkAdminGuard, (req, res) => res.json([]))

mainRouter.get("/shop", (req, res) => res.json([]))

