import { Sequelize } from "sequelize";

export const sequelize = new Sequelize({
    dialect: "postgres",
    database: "imtixon_6_oy",
    port: 5432,
    host: "localhost",
    password: "INFERNIJ.1",
    username: "postgres",
    logging: false,
});

export async function dbConnection() {
    try {
        await sequelize.authenticate();

        await import("../models/index.js")
        
        await sequelize.sync({alter: true});

        console.log(`DB successfully connected !`)
    }catch (err){
        console.log(`DB connection error: ${err.message}`);
        throw new Error(`DB connection error: ${err.message}`)
    }
};

