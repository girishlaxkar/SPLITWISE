import mongoose from "mongoose";

const otpSchema = mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
    otp:String,
    otpExpire:Date,
})

const Otp = mongoose.model("Otp",otpSchema);

export{Otp};