import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const comm = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected ${comm.connection.host}`);
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
}