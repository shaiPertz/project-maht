import mongoose from 'mongoose';

export const connect = async () => {
    try {
    const db = await mongoose.connect(process.env.MONGO_API_KEY);
        console.log("✅ Connected to MongoDB");
    } catch (err) {
        console.error("❌ MongoDB connection error:", err.message);
        process.exit(1); // עצור את התהליך אם החיבור נכשל
    }

}