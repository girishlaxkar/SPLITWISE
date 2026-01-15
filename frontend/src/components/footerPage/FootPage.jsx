import React from "react";
import { Link } from "react-router-dom";

function FootPage() {
  const a1 = [
  { name: "About", path: "/about" },
  { name: "Press", path: "/press" },
  { name: "Blog", path: "/blog" },
  { name: "Jobs", path: "/jobs" },
  { name: "Calculators", path: "/calculators" },
  { name: "API", path: "/api" },
];

  const a2 = [
  { name: "Log in", path: "/login" },
  { name: "Sign up", path: "/signUp" },
  { name: "Reset password", path: "/reset-password" },
  { name: "Setting", path: "/settings" },
  { name: "Splitwise Pro", path: "/pro" },
  { name: "Splitwise Pay", path: "/pay" },
  { name: "Splitwise Card", path: "/card" },
];
  const a3 = [
  { name: "Contact us", path: "/contact" },
  { name: "FAQ", path: "/faq" },
  { name: "Site status", path: "/status" },
  { name: "Terms of Service", path: "/terms" },
  { name: "Privacy Policy", path: "/privacy" },
];
  return (
    <div className="flex w-screen h-[60vh] justify-between mt-[17vh] px-70">
      <div className="flex gap-15">
        <ul className="">
          <li className="text-teal-400 font-bold">Splitwise</li>
          {
            a1.map((e,index)=>(
                <li key={index} className="text-[14px]"><Link to={e.path}>{e.name}</Link></li>
            ))
          }
        </ul>
        <div className="h-30 border border-gray-300"></div>
        <ul className="">
          <li className="text-orange-400 font-bold">Account</li>
          {
            a2.map((e,index)=>(
                <li key={index} className="text-[14px]"><Link to={e.path}>{e.name}</Link></li>
            ))
          }
        </ul>
        <div className="h-30 border border-gray-300"></div>
        <ul className="">
          <li className="text-black font-bold">More</li>
          {
            a3.map((e,index)=>(
                <li key={index} className="text-[14px]"><Link to={e.path}>{e.name}</Link></li>
            ))
          }
        </ul>
      </div>
      <div>
      <div className="flex">
        <a href="">
          <img className="h-12" src="/google.png" alt="" />
        </a>
        <a href="">
          <img className="h-12 rounded-xl" src="/apple.png" alt="" />
        </a>
      </div>
        <h5 className="ml-20 mt-4">Made with :) in Providence, RI, USA</h5>
      </div>
    </div>
  );
}
export default FootPage;
