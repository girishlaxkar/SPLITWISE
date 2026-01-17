import jwt from "jsonwebtoken";
import { Otp } from "../Models/otp.user.js";
import { User } from "../Models/user.model.js";

import { ApiError } from "../Utils/ApiError.js";
import { ApiRespose } from "../Utils/ApiResponse.js";
import { asyncHandler } from "../Utils/AsyncHandler.js";
import { sentOtpEmail } from "../Utils/nodemailer.js";
import { RefreshToken } from "../Models/refreshToken.model.js";

const generateRefreshAndAccesstoken = async (userId) => {
  const user = await User.findById(userId);
  const refreshToken = await user.generateRefreshToken();
  const accessToken = await user.generateAccessToken();
  return { accessToken, refreshToken };
};

const getUsersData = asyncHandler(async (req, res, next) => {
    if (!req.user) {
      throw new ApiError(401, "Unauthorized");
    }
    res.send(new ApiRespose(200, req.user, "User data fetched successfully"));
});

const registerUser = asyncHandler(async (req, res, next) => {
  //1.get userdetails,2.puri hai,3.phle se he to nhi hai,4.
  const { name, email, password } = req.body;
  if ([name, email, password].some((field) => field?.trim() == "")) {
    throw new ApiError(400, "All details are required");
  }
  const isExist = await User.findOne({ email });
  if (isExist) {
    throw new ApiError(400, "User Already Exist");
  }
  const otp = await sentOtpEmail(email);
  console.log(otp);
  const user = await User.create({
    name,
    email,
    password,
  });
  const userOtp = await Otp.create({
    userId: user._id,
    otp,
    otpExpire: Date.now() + 50 * 6 * 1000,
  });
  res.send(new ApiRespose(200, { userId: user._id }, "user registered"));
});

const verifySignupOtp = asyncHandler(async (req, res, next) => {
  const { userId, otp } = req.body; //here userid is cominf from registeruser response and otp will come from user

  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "User not found");

  // ✅ USER ALREADY VERIFIED → RETURN SUCCESS
  if (user.isVerified) {
    return res.send(
      new ApiRespose(200, "User already verified")
    );
  }

  const userOtp = await Otp.findOne({ userId });
  console.log(userOtp);
  if (!userOtp) throw new ApiError(410, "OTP not found");
  if (String(userOtp.otp) != String(otp)) {
    throw new ApiError(401, "invalid otp");
  }
  if (userOtp.otpExpire < Date.now()) {
    await User.deleteOne({_id:userId});
    await Otp.deleteOne({userId});
    throw new ApiError(401, "OTP EXIPRED");
  }

  await User.findByIdAndUpdate(
    userId,
    { $set: { isVerified: true } },
    { new: true }
  );
  await Otp.deleteOne({ userId });

  res.send(new ApiRespose(200,user, "user verified successfully"));
});

const loginUser = asyncHandler(async (req, res, next) => {
  //1.details , 2.find user , 3.password sahi? , 4.generate tokens 5.set cookies
  const { email, password } = req.body;
  if ([email, password].some((field) => field?.trim() == "")) {
    throw new ApiError(400, "Please provide full information");
  }
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  const isPassCorrect = await user.iPc(password);
  if (!isPassCorrect) {
    throw new ApiError(401, "Invalid Password");
  }

  const userToken = jwt.sign(
    {
      sub: user._id.toString(),
      purpose: "LOGIN_OTP",
    },
    process.env.JWT_LOGIN_SECRET,
    {
      expiresIn: "5m",
    }
  );

  const otp = await sentOtpEmail(email);
  console.log(otp);
  await Otp.create({
    otp,
    userId: user._id,
    otpExpire: Date.now() + 60 * 5 * 1000,
  });
  res.send(new ApiRespose(200, { userToken }, "OTP sent to your email."));
});

const verifyLoginOtp = asyncHandler(async (req, res, next) => {
  const { userToken, otp } = req.body; //here userid is coming from loginuser response and otp will come from user
  console.log(userToken);
  
  const decoded = jwt.verify(userToken, process.env.JWT_LOGIN_SECRET);
  if (decoded.purpose != "LOGIN_OTP") {
    throw new ApiError(401, "Invalid login token");
  }
  const userId = decoded.sub;
  const userOtp = await Otp.findOne({ userId });
  console.log(userOtp);
  if (!userOtp) throw new ApiError(401, "OTP not found");
  if (userOtp.otpExpire < Date.now()) throw new ApiError(401, "OTP EXIPRED");
  if (userOtp.otp != otp) throw new ApiError(401, "invalid otp");
  await User.findByIdAndUpdate(
    userId,
    { $set: { isVerified: true } },
    { new: true }
  );
  await Otp.deleteOne({ userId });
  const user = await User.findById(userId);
  console.log(user._id);
  const { refreshToken, accessToken } = await generateRefreshAndAccesstoken(
    user._id
  );
  console.log("refreshToken ",refreshToken,"accessToken ", accessToken);
  

  await RefreshToken.create({
    userId,
    refreshToken,
  });

  const loggedInUser = await User.findOne(user._id).select("-password");

  const Option = {
    httpOnly: true,
    secure: true,
  };
  res
    .status(200)
    .cookie("refreshToken", refreshToken, Option)
    .cookie("accessToken", accessToken, Option)
    .json(
      new ApiRespose(
        201,
        { user: loggedInUser, accessToken, refreshToken },
        "User logged in successfully"
      )
    );
});

const logOutUser = asyncHandler(async (req, res, next) => {
  try {
    await RefreshToken.deleteOne({ userId: req.user._id });
    const options = {
      httpOnly: true,
      secure: true,
    };
    res
      .status(200)
      .clearCookie("accessToken", options)
      .clearCookie("refreshToken", options)
      .json(new ApiRespose(200, null, "User logged out successfully"));
  } catch (error) {
    throw new ApiError(401, "User logout failed");
  }
});

export {
  registerUser,
  loginUser,
  logOutUser,
  verifyLoginOtp,
  verifySignupOtp,
  getUsersData,
};
