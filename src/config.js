import dotenv from "dotenv";
dotenv.config();
export const serverConfig = {
    admin: {
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
    }
}