import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { mainRouter } from "./routes/main.routes.js";
import { dbConnection } from "./lib/db.service.js";
import { hashSync } from "bcrypt";
import cookieParser from "cookie-parser";

dbConnection().catch(() => process.exit(1));

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/api", mainRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on ${PORT}-port`));
