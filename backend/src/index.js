import dotenv from 'dotenv';
dotenv.config({
    path:"../.env"
});
import { connectDB } from "./DB/index.js";
import { app } from './app.js';

connectDB()
.then(()=>{
    app.on("error",(err)=>{
        console.log("ERR: ",err);
        throw err;
    })
    app.listen(process.env.PORT||8000,()=>{
        console.log(`server running at port : ${process.env.PORT}`);
    })
})
.catch((err)=>{
    console.log("Mongodb connection failed ",err);
})