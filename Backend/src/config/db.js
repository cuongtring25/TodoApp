import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGDBCONNECT);
    console.log("connect database successfully");
  } catch (error) {
    console.log(error);
    process.exit(1); //exit with error
  }
};
export default connectDB;
