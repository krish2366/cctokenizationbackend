import mongoose from "mongoose";
import config from './config.js'

const connectDB = async () =>{
    try {
        await mongoose.connect(config.db.uri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error("MongoDB Connection Error:", err.message);
        process.exit(1);
    }
}

export default connectDB;