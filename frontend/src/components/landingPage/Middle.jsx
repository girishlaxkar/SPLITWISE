import React, { useState } from "react";
import { Link } from "react-router-dom";

function Middle() {
    const[color,setColor] = useState("");
    function handleColor(e) {
        setColor(e.target.dataset.color)
    }
  return (
    <div className="w-full h-full flex items-center justify-between  px-60 py-20 ">
      <div className="w-[37%] flex flex-col gap-4">
        <h1 className=" font-bold text-[46px] leading-15">
          Less stress when sharing expenses{" "}
          <span className="text-teal-400">with housemates.</span>
        </h1>
        <div className=" text-5xl">
          <span className="cursor-pointer" onClick={handleColor} data-color="teal">✈️</span>
          <span className="cursor-pointer" onClick={handleColor} data-color="blue">🏠</span>
          <span className="cursor-pointer" onClick={handleColor} data-color ="red">❤️</span>
          <span className="cursor-pointer" onClick={handleColor} data-color="grey">✳️</span>
        </div>
        <h4 className=" w-[80%] leading-5 text-[18px]">
          Keep track of your shared expenses and balances with housemates,
          trips, groups, friends, and family.
        </h4>
        <Link to={"/login"}><button className=" w-[48%] py-4 text-[18px] text-white font-medium rounded-md bg-teal-400">Sign up</button></Link>
        <p>Free for iPhone , Android , and web.</p>
      </div>
      <div className="text-[400px] flex justify-center items-center">
         <img className="h-100" src={(color=="teal"?"/airplain":color=="blue"?"/home":color=="red"?"/heart":"/cross")+".png"} alt="" /> 
      </div>
    </div>
  );
}

export default Middle;
