import React, { useState } from "react";
import DashNav from "../DashNav/DashNav";
import { Link } from "react-router-dom";

function DashBoard2() {
  const [isActive, setIsActive] = useState("Dashboard");
  return (
    <div className="h-screen overflow-x-hidden">
      <DashNav className="w-full" color={"teal-400"} />
      <div className="flex w-screen h-screen">
        <div className=" w-[22%] pr-10 text-gray-400 mt-2">
          <div className="flex flex-col">
            <div
              onClick={() => setIsActive("Dashboard")}
              className=" w-full flex"
            >
              <div
                className={`w-[3%] ${
                  isActive == "Dashboard" ? "bg-teal-400" : "bg-white"
                } `}
              ></div>
              <Link className="text-[16px] p-1 pr-13 rounded hover:bg-gray-100">
                Dashboard
              </Link>
            </div>
            <div onClick={() => setIsActive("Recent")} className=" w-full flex">
              <div
                className={`w-[3%] ${
                  isActive == "Recent" ? "bg-teal-400" : "bg-white"
                } `}
              ></div>
              <Link className="text-[16px] p-1 pr-13 rounded hover:bg-gray-100">
                Recent activity
              </Link>
            </div>
            <div
              onClick={() => setIsActive("Expenses")}
              className=" w-full flex"
            >
              <div
                className={`w-[3%] ${
                  isActive == "Expenses" ? "bg-teal-400" : "bg-white"
                } `}
              ></div>
              <Link className="text-[16px] p-1 pr-13 rounded mb-3 hover:bg-gray-100">
                All expenses
              </Link>
            </div>
          </div>
          <div className="mb-3">
            <div className="bg-gray-100 text-[14px] flex justify-between px-2 py-1">
              <h3>GROUPS</h3>
              <Link>+ ADD</Link>
            </div>
            <div className=" w-full flex" onClick={() => setIsActive("group1")}>
              <div
                className={`w-[3%] ${
                  isActive == "group1" ? "bg-teal-400" : "bg-white"
                } `}
              ></div>
              <Link className="">1400 Thakur's Villa</Link>
            </div>
            <div className=" w-full flex" onClick={() => setIsActive("group2")}>
              <div
                className={`w-[3%] ${
                  isActive == "group2" ? "bg-teal-400" : "bg-white"
                } `}
              ></div>
              <Link className="">1400 Thakur's Villa</Link>
            </div>
          </div>
          <div className="mb-4">
            <div className="bg-gray-100 text-[14px] flex justify-between px-2 py-1 ">
              <h3>FRIENDS</h3>
              <Link>+ ADD</Link>
            </div>
            <div
              className=" w-full flex"
              onClick={() => setIsActive("friend1")}
            >
              <div
                className={`w-[3%] ${
                  isActive == "friend1" ? "bg-teal-400" : "bg-white"
                } `}
              ></div>
              <Link>Friend1</Link>
            </div>
            <div
              className=" w-full flex"
              onClick={() => setIsActive("friend2")}
            >
              <div
                className={`w-[3%] ${
                  isActive == "friend2" ? "bg-teal-400" : "bg-white"
                } `}
              ></div>
              <Link>Friend2</Link>
            </div>
          </div>
          <div className="bg-teal-400 ml-2 text-white font-semibold px-3 py-1">
            invite friends
          </div>
          <div className="h-20 border  ml-2 p-1 border-gray-400">
            <input
              className="border p-1 mb-1 border-gray-400 rounded"
              type="text"
              placeholder="Enter an email address"
            />
            <button className="p-1 rounded text-black bg-gray-200 w-1/2">
              Send invite
            </button>
          </div>
        </div>

        <div className=" w-[46%] shadow-xl h-full">
          {isActive == "Dashboard" ? (
            <div className="shadow-xl h-full">
              <div className="nav flex p-2 justify-between items-center bg-gray-100">
                <h2>Dashboard</h2>
                <div>
                  <button className="p-2 mr-2 bg-orange-400 rounded">
                    Add an expense
                  </button>
                  <button className="p-2 bg-teal-400 rounded">Settle up</button>
                </div>
              </div>
              <div className="flex justify-between gap-10 p-13">
                <img className="h-73" src="/DB2.png" alt="" />
                <div>
                  <h1 className="font-semibold text-3xl leading-8">
                    You're all settles up. Awesome
                  </h1>
                  <h5 className="text-gray-400 w-60 mt-3">
                    To add a new expense, click the orange “Add an expense”
                    button.
                  </h5>
                </div>
              </div>
            </div>
          ) : null}
        </div>
        <div className="w-[22%] px-6 py-3">
          {isActive == "Dashboard" || "Recent" ? (
            <div>
              <h5 className="font-semibold text-[18px] text-gray-400">
                Splitwise on the go
              </h5>
              <p className="text-[13px] w-45 leading-3.5 my-1">
                Get the free Splitwise app and add IOUs from anywhere:
              </p>
              <div className="flex flex-col gap-1 mt-3 items-start">
                <Link>
                  <img className="h-18" src="/App.svg" alt="" />
                </Link>
                <Link>
                  <img className="h-18 w-54" src="/playstore.png" alt="" />
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default DashBoard2;
