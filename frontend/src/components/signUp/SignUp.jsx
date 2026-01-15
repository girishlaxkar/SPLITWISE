import React, { useState } from "react";
import axios from "axios";
import { redirect, useNavigate } from "react-router-dom";
import { AuthContext, UserInfoProvider } from "../../context/UserInfoProvider";
import { useContext } from "react";

function SignUp() {
  const [error, setError] = useState({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [login, setLogin] = useState("login");
  const [otp, setOtp] = useState("");
  const [userId, setUserId] = useState("");
  const navigate = useNavigate();
  const { userData, setUserData } = useContext(AuthContext);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setPending(true);
    setError({});
    let newError = {};

    if (!name.trim()) newError.name = "Name can't be blank";
    if (!password || password.length < 8)
      newError.password = "Password is too short (minimum is 8 characters)";
    if (!email.includes("@"))
      newError.email = "Please enter valid email address.";

    if (Object.keys(newError).length > 0) {
      setError(newError);
      setPending(false);
      return;
    }

    try {
      const newUser = {
        name,
        email,
      };

      const res = await axios.post("/api/v1/users/register-user", {
        name,
        email,
        password,
      });
      console.log("please verify otp", res.data.data.userId);
      setUserId(res.data.data.userId);
      setPending(false);

      setLogin("otp"); // move to OTP screen only after success
    } catch (error) {
      console.log("signup Failed", error);
      setPending(false);
    }
  };

  const handleOtpVerification = async (e) => {
    e.preventDefault();
    setPending(true);
    setError({});
    let err = {};

    if (otp.trim().length < 6) {
      err.otpError = "Please enter valid OTP";
    }

    if (Object.keys(err).length > 0) {
      setError(err);
      setPending(false);
      setLogin("otp");
      return;
    }
    try {
      const res = await axios.post("/api/v1/users/verify-signup-otp", {
        userId,
        otp:otp.trim(),
      });
      setPending(false);
        console.log("signup successfully", res.data);
        console.log(res.data.data);
        setUserData({ email:res.data.data.email, name:res.data.data.name });
        navigate("/dashboard");
    } catch (error) {
      console.log("entered in error");
      setPending(false);
      setError({
    otpError:
      error?.response?.data?.message || "Invalid OTP, please try again",
  });
    }
  };

  return (
    <div className="flex justify-center items-center gap-5">
      <img className="h-60" src="/logo.png" alt="logo" />
      {login === "login" ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h3 className="font-bold text-gray-400">INTRODUCE YOURSELF</h3>

          {Object.keys(error).length > 0 && (
            <span className="bg-red p-4">
              <h5>The Following errors occurred:</h5>
              <ul>
                {error.name && <li>{error.name}</li>}
                {error.password && <li>{error.password}</li>}
                {error.email && <li>{error.email}</li>}
              </ul>
            </span>
          )}

          {/* name */}
          <div className="flex flex-col">
            <label className="text-2xl" htmlFor="name">
              Hi there! My name is
            </label>
            <input
              onChange={(e) => setName(e.target.value)}
              className="border h-11 w-80 text-2xl border-gray-400"
              type="text"
              name="name"
              id="name"
            />
          </div>

          {/* password */}
          <div className="flex flex-col">
            <label htmlFor="password">
              And here's my <span className="font-bold">Password:</span>
            </label>
            <input
              onChange={(e) => setPassword(e.target.value)}
              className="border h-9 w-80 border-gray-400"
              type="password"
              name="password"
              id="password"
            />
          </div>

          {/* email */}
          <div className="flex flex-col">
            <label htmlFor="email">
              Here's my <span className="font-bold">email address:</span>
            </label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              className="border h-9 w-80 border-gray-400"
              type="email"
              name="email"
              id="email"
            />
          </div>

          {/* button */}
          <div className="flex items-center gap-7">
            <button
              type="submit"
              className="px-7 py-3 rounded-md bg-orange-400"
              disabled={pending}
            >
              {pending ? "Signing up..." : "Sign me up!"}
            </button>
            <h5>or</h5>
            <button className="px-7 py-3 shadow border rounded-md">
              Sign up with Google
            </button>
          </div>
          <a
            className="text-blue-600"
            href="https://www.splitwise.com/terms"
            target="_blank"
            rel="noopener noreferrer"
          >
            By signing up, you accept the Splitwise Terms of Service.
          </a>
        </form>
      ) : login === "otp" && (
        <form onSubmit={handleOtpVerification}>
          {error.otpError && <h4 className="text-red-500">{error.otpError}</h4>}
          <div className="flex flex-col gap-2">
            <label className="text-xl" htmlFor="otp">
              Please verify your <span className="font-bold">OTP</span> :
            </label>
            <input
              onChange={(e) => setOtp(e.target.value)}
              className="border h-11 w-80 text-2xl border-gray-400"
              type="text"
              name="otp"
              id="otp"
            />
            <button
              type="submit"
              className="px-7 py-3 rounded-md bg-orange-400"
              disabled={pending}
            >
              {pending ? "Verifying..." : "Submit"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default SignUp;

// import nodemailer from "nodemailer";

// const generateOtp = () => {
//   return Math.floor(100000 + Math.random() * 900000);
// };

// // export const sendOtpEmail = async (recipientEmail) => {
// //   const otp = generateOtp();

// //   // console.log("Brevo API Key:", process.env.BREVO_API_KEY);

// //     const transporter = nodemailer.createTransport({
// //       host: "smtp.gmail.com",
// //       port: 587,
// //       secure: false,
// //       auth: {
// //         user: "laxkargirish1@gmail.com",
// //         pass: "oojh qurl svdi ujre",
// //       },
// //     });

// //     const sendEmail = async () => {
// //       try {
// //         const info = await transporter.sendMail({
// //           from: '"codebygirish" <laxkargirish1@gmail.com>',
// //           to: recipientEmail,
// //           subject: "Your OTP Code",
// //           text: `Your OTP is ${otp}`,
// //         });
// //         console.log(info);
// //         return otp;
// //       } catch (error) {
// //         console.log(error);
// //       }
// //     };
// //     sendEmail();
// // };
