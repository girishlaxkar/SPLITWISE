import { User } from "../Models/user.model.js";
import { ApiError } from "../Utils/ApiError.js";
import { asyncHandler } from "../Utils/AsyncHandler.js";
import jwt from 'jsonwebtoken'

export const verifyJWT = asyncHandler(async(req,_,next)=>{
    try {
        const token = req.cookies?.accessToken || req.header
        ("Authorization")?.replace("Bearer ","");
        if (!token) {
            throw new ApiError(401,"UnAuthorized not token provided");
        }
        const decodedToken =  jwt.verify(token,process.env.JWT_ACCESS_SECRET);//it will return the object you signed
        const user = await User.findById(decodedToken?._id)//-decodedToken?._id=> most likely be a string
        if (!user) {
            throw new ApiError(401,"User not found");
        }
        req.user = user;
        next();
    } catch (error) {
        throw new ApiError(401,error?.message||"Invalid Token");
    }   
})
