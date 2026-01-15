import { Router } from "express";
import { getUsersData, loginUser, logOutUser, registerUser, verifyLoginOtp, verifySignupOtp } from "../Controller/user.contoller.js";
import {verifyJWT} from "../Middleware/auth.middleware.js"
import{body} from 'express-validator';
import { get } from "mongoose";
const  router = Router();

router.route("/register-user").post([
    body('email').isEmail().withMessage("Invalid Email"),
    body('name').isLength({min:3}).withMessage("Name must be at least 3 characters long"),
    body('password').isLength({min:6}).withMessage("Password must be at least 6 characters long")
],registerUser);
router.route("/verify-signup-otp").post(verifySignupOtp);
router.route("/login-user").post([ 
    body('email').isEmail().withMessage("Invalid Email"),
    body('password').isLength({min:6}).withMessage("Password must be at least 6 characters long")
],loginUser);   
router.route("/verify-login-otp").post(verifyLoginOtp);
router.route("/logout-user").get(verifyJWT,logOutUser);
router.route("/get-user-data").get(verifyJWT,getUsersData);


export {router};
