import React, { useState } from "react";
import { Link } from "react-router-dom";
import Rooms from "../Rooms/Rooms";

function ApartmentRent() {
  const [rent, setRent] = useState("");
  const [rooms, setRooms] = useState(2);
  const [pages, setpages] = useState(1);
  const handleFirstPage = () => {
    if (!rent.trim()) {
      alert("please select rent and rooms");
      return;
    }
    if (pages<4) {
      setpages(pages+1);      
    }
  };
  return (
    <div className="">
      <div className=" mx-93 flex gap-6">
        <img className="h-38" src="/calHome.png" alt="" />
        <div>
          <h1 className="text-3xl font-semibold flex">
            <img
              className="inline h-9"
              src="https://assets.splitwise.com/assets/core/logo-square-582498e5c46eff261e2f4d4792ad87723d5cde92da0519c67b919457bdd4f8c9.svg"
              alt=""
            />
            <span>The Splitwise</span>
          </h1>
          <h1 className="text-3xl font-semibold">rent-splitting-calulator</h1>
          <p className="w-135 mt-2">
            Moving into a new place? We’ll tell you how to split the rent
            fairly, based on room size, closets, bathrooms, and more.
          </p>
          <p className="text-[11px] mt-2 text-gray-400">
            Curious about how our fairness calculator works? Check out our{" "}
            <Link className="text-[13px] text-blue-400">blog post</Link>
          </p>
        </div>
      </div>
      <div className="mt-6 w-220 h-18 pt-3  rounded-xl m-auto bg-gray-100 text-center">
        <h1 className="text-2xl font-semibold">
          Step {pages == "1" ? "One" : pages == "2" ? "two" : "three"}
        </h1>
        <h5 className="text-[13px]">(of three)</h5>
      </div>
      {pages == 1 ? (
        <div className="flex w-full h-[40%] gap-4 flex-col justify-center items-center ">
          <div className="flex gap-6 text-[14px]">
            <label htmlFor="rent">How much is the monthly rent?</label>
            <div className="flex gap-1">
              <h1>$</h1>
              <input
                onChange={(e) => setRent(e.target.value)}
                className="w-20 border border-gray-300"
                type="text"
                name="rent"
                id="rent"
              />
            </div>
          </div>
          <div className="flex gap-5 text-[14px]">
            <label htmlFor="rooms">How many bedrooms are there?</label>
            <div className="flex gap-1">
              <select
                onChange={(e) => setRooms(e.target.value)}
                className="border p-1 text-[11px] border-gray-300"
                name="rooms"
                id="rooms"
              >
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
              </select>
              <h5>bedrooms</h5>
            </div>
          </div>
        </div>
      ) : pages ==2? <Rooms roomCount={rooms}/>:null}
      <div className="btn mt-4 mx-auto w-60">
        {
          pages>"1"?
        <button
        onClick={()=>setpages(pages-1)}
        className="bg-gray-500  w-20 px-4 py-2 text-white text-[14px] rounded"
      >
        Back
      </button>:null
        }
      <button
        onClick={handleFirstPage}
        className="bg-orange-500 ml-3  px-4 py-2 text-white text-[15px] rounded"
      >
        Next step
      </button>
      

      </div>
    </div>
  );
}

export default ApartmentRent;
