import React, { useContext } from "react";
import { AuthContext } from "../../context/UserInfoProvider";
import { useState } from "react";
import { useEffect } from "react";
import Button from "../button/Button";
import { Link} from "react-router-dom";
import DashNav from "../DashNav/DashNav";
import DashBoard2 from "./DashBoard2";

function DashBoard() {
  const[skipSetup,setSkipSetup] = useState("dashboard1");
  const handleSkipSetup = (e)=>{
    setSkipSetup("dashboard2")
  }

  return (
    <div className="h-screen w-screen" >
      <DashNav color={"teal-400"}/>
      {
        skipSetup=="dashboard2"?<DashBoard2/>:
      <div className="flex h-[90%] mt-9 w-full justify-center gap-5">
        <img className="h-[55%]" src="/dashboard.png" alt="" />
        <div className="h-[55%] flex flex-col items-center gap-2">
            <div className="flex items-center">
            <img className="h-15" src="/logo.png" alt="" />
            <h1 className="text-[40px] font-medium">Welcome to Splitwise!</h1>
            </div>
            <div className="w-[63%] text-center">
            <h4 className="text-xl mb-5">What would you like to do first</h4>
            <div className="flex flex-col gap-3">
                <Link to={"/"}><Button text="white" color={"orange-400"} tag={"Add your apartment"}/></Link>
                <Link><Button text="white" color={"orange-400"} tag={"Add a group trip"}/></Link>
                <Link onClick={handleSkipSetup}><Button color={"gray-100"}  tag={"Skip setup for now"}/></Link>
                <h5 className="text-[14px]">Looking for our fairness calculator? <Link to={"/calculator"} className="text-blue-400">Click here.</Link></h5>
            </div>
            </div>
        </div>
      </div>
      }

    </div>
  );
}

export default DashBoard;
