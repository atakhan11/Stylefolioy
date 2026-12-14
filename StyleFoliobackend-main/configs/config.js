import { configDotenv } from "dotenv";
import mongoose from "mongoose";

configDotenv();

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log(
            `Database connected: ${mongoose.connection.host}`
        );
    } catch (error) {
        console.error("Database connection failed:", error.message);
        throw error;
    }
};