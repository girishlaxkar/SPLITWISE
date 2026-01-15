import React from "react";
import { Link } from "react-router-dom";

function Fpage() {
  return (
    <div className="w-screen h-[90vh] bg-purple-500 flex justify-center gap-90">
      <div className="flex items-center justify-center flex-col gap-2">
        <h3 className="text-white text-[27px] font-bold">
          Get even more with PRO
        </h3>
        <h5 className="text-white px-8 text-[18px] w-115 text-center leading-6">
          Get even more organized with receipt scanning, charts and graphs,
          currency conversion, and more!
        </h5>
        <Link to={"/signUp"}>
          <button className="px-10 py-3 rounded-md mt-2 bg-black/30 border border-white text-white font-bold ">
            Sign up
          </button>
        </Link>
      </div>
      <div className="flex items-end justify-center">
        <img className="h-[77%]" src="/fpage.png" alt="" />
      </div>
    </div>
  );
}

export default Fpage;
