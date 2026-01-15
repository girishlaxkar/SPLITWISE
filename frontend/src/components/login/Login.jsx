import React from "react";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [login, setLogin] = useState("login");
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassowrd] = useState("");
  const [errors, setErrors] = useState({});
  const [pending, setPending] = useState(false);
  const [userId,setUserId] = useState("");
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setPending(true);
    setErrors({});
    let newErrors = {};
    try {
      if (!email || !email.includes("@")) {
        newErrors.email = "please enter valid email";
      }
      if (!password && password.trim().length < 8) {
        newErrors.pass = "password too short (minimum 8 characters)";
      }
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setPending(false);
        return;
      }
      const res = await axios.post("/api/v1/users/login-user", {
        email,
        password,
      });
      console.log("please verify otp");
      console.log(res.data.data.userId);
      setUserId(res.data.data.userId)
      setLogin("otp");
      setPending(false);
    } catch (error) {
      console.log("failed to login ",error);
      setPending(false);
    }

  };
  const handleOtpSubmit =async(e)=>{
    e.preventDefault();
    setErrors({});
    setPending(true);
    let newError = {};
    try {
      if (!otp) {
        newError.otp = "please enter otp";
      }
      if (Object.keys(newError).length>0) {
        setErrors(newError);
        setPending(false);
        return;
      }
      const res = await axios.post("/api/v1/users/verify-login-otp",{
        userId,otp
      });
      if (res) {
        console.log("user logged in suucessfully",res.data);
        setPending(false);
        navigate("/dashboard");
      }
    } catch (error) {
      console.log("failed to log in ",error);
    }
  } 

  return (
    <div>
      {login == "login" ? (
        <form
          onSubmit={handleLoginSubmit}
          className="flex m-auto flex-col items-start gap-4 p-15 shadow-2xl rounded-2xl w-[40vw] h-[90vh]"
        >
          {Object.keys(errors).length > 0 ? (
            <span>
              {errors.email ? <h4>{errors.email}</h4> : null}
              {errors.pass ? <h4>{errors.pass}</h4> : null}
            </span>
          ) : null}

          <h1 className="text-[29px]">Log in</h1>
          <div className="w-full">
            <label className="block" htmlFor="email">
              Email address
            </label>
            <input
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className=" border w-full h-11 border-gray-200"
              type="email"
              name="email"
              id="email"
            />
          </div>
          <div className="w-full">
            <label className="block" htmlFor="password">
              Password
            </label>
            <input
              onChange={(e) => {
                setPassowrd(e.target.value);
              }}
              className=" border w-full h-11 border-gray-200"
              type="password"
              name="password"
              id="password"
            />
          </div>
          <button disabled={pending} className="w-full h-11 bg-green-600">{pending?"Loggin in":"log in"}</button>
          <a href="" className="ml-40 text-green-600 font-bold">
            Forgot your password?
          </a>
          <div className=" mt-7 ml-47 flex items-center gap-2">
            <div className="w-10 h-0 border border-gray-400"></div>
            <h4 className="text-gray-400">or</h4>
            <div className="w-10 h-0 border border-gray-400"></div>
          </div>
          <button className="w-full h-11 shadow-xl border-gray-300 border">
            log in with Google
          </button>
        </form>
      ) : (
        login == "otp" && (
          <form
            onSubmit={handleOtpSubmit}
            className="flex m-auto flex-col items-start gap-4 p-15 shadow-2xl rounded-2xl w-[40vw] h-[55vh]"
          >
            <h1 className="text-[29px]">VERIFY OTP</h1>
            <div className="w-full">
              <label className="block" htmlFor="otp">
                Enter otp :
              </label>
              <input
                onChange={(e) => {
                  setOtp(e.target.value);
                }}
                className=" border w-full h-11 border-gray-200"
                type="text"
                name="otp"
                id="otp"
              />
            </div>
            <button disabled={pending} className="w-full h-11 bg-green-600">{pending?"verifying otp":"verify otp"}</button>
            <a href="" className="ml-50 text-green-600 font-bold">
              resend otp
            </a>
          </form>
        )
      )}
    </div>
  );
}

export default Login;
