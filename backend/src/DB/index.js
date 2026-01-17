import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async ()=>{
    try {
        console.log(process.env.MONGODB_URL);
        console.log(DB_NAME);
        
        console.log(`${process.env.MONGODB_URL}/${DB_NAME}`);
       const connectionInstance= await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
       
        // const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);//tell whole url where mongodb connection happens
    } catch (error) {
        console.log("MONGODB connection failed ",error);
        process.exit(1);    // -> Immediately stops the Node.js process
        
    } 
}
export {connectDB};