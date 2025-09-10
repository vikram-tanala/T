import mongoose from "mongoose";

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI ;
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, { dbName: process.env.DB_NAME});
  console.log("MongoDB connected");
};
