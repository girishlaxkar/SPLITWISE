import nodemailer from "nodemailer";

const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000);
};

export const sentOtpEmail = async (recipientEmail) => {
  const otp = generateOtp();
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.APP_EMAIL,
        pass: process.env.APP_PASS,
      },
    });
    const mailOption = {
      from: process.env.APP_EMAIL, // sender address (your app Gmail)
      to: recipientEmail, // recipient (user's email)
      subject: "Your OTP Code", // subject line
      text: `Your OTP is ${otp}`,
    };
    const info = await transporter.sendMail(mailOption);
    console.log("✅ OTP email sent:", info.response);
    return otp;
  } catch (error) {
    console.log("Failed to send otp ", error);
  }
};
