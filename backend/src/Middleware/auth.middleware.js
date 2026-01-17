import { User } from "../Models/user.model.js";
import { ApiError } from "../Utils/ApiError.js";
import { asyncHandler } from "../Utils/AsyncHandler.js";
import jwt from 'jsonwebtoken'

export const verifyJWT = asyncHandler(async(req,_,next)=>{
        const token = req.cookies?.accessToken || 
        req.header("Authorization")?.replace("Bearer ","");
        console.log(token);
        
        if (!token) {
            throw new ApiError(401,"UnAuthorized not token provided");
        }
        console.log(process.env.JWT_ACCESS_SECRET);
        
        const decodedToken =  jwt.verify(token,process.env.JWT_ACCESS_SECRET);//it will return the object you signed
        console.log(decodedToken);
        
        const user = await User.findById(decodedToken?._id).select("-password")//-decodedToken?._id=> most likely be a string
        if (!user) {
            throw new ApiError(401,"User not found");
        }
        req.user = user;
        next(); 
})
