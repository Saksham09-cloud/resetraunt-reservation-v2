import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "./config/config.env" });

export const dbConnection = () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.log("❌ MONGO_URI is undefined");
    return;
  }

  mongoose
    .connect(uri, {
      dbName: "test", // optional
    })
    .then(() => {
      console.log("✔ MongoDB connected");
    })
    .catch((err) => {
      console.log("❌ Some error occured while connecting:", err);
    });
};
