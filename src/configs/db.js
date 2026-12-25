import mongoose from "mongoose";

export const connectDB = async (mongo_uri) => {
  if (!mongo_uri) {
    throw new Error("MONGO_URI is missing!");
  }
  const connection = await mongoose.connect(mongo_uri);
  console.log(
    `MongoDB connected: ${connection.connection.host}`
  );
  return connection;
};