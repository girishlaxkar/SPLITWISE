import React, { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../../context/UserInfoProvider";
import { Link, useLocation, useNavigate } from "react-router-dom";

function DashNav({ color, height, h2Color, imgWidh = "10", h2Height = "xl" }) {
  const location = useLocation();
  const [dropDown, setDropDown] = useState(false);
  const { userData } = useContext(AuthContext);
  console.log(userData);
  return (
    <div>
      <nav
        className={`w-full h-13 flex justify-between px-40 items-center bg-${color}`}
      >
        <div className={`flex h-${height} items-center gap-2`}>
          <img className={`h-full w-${imgWidh}`} src="/logo.png" alt="" />
          <h2 className={`text-${h2Height} text-${h2Color} font-bold`}>
            Splitwise
          </h2>
        </div>
        <div className="flex h-[76%] items-center gap-2">
          {location.pathname == "/calculator" && (
            <Link to={"/dashboard"}>Home</Link>
          )}
          <img
            className="rounded-full h-full"
            src="https://s3.amazonaws.com/splitwise/uploads/user/default_avatars/avatar-ruby17-50px.png"
            alt=""
          />
          <div className="relative inline-block text-left">
            <h3 onClick={() => setDropDown((prev) => !prev)}>
              {userData?.name}
            </h3>
            {dropDown && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-white shadow-lg rounded z-50">
                <ul className="flex flex-col text-gray-700">
                  <Link to="/setting/account" className="px-4 py-2 hover:bg-gray-100">
                    Your account
                  </Link>
                  <Link
                    to="/create-group"
                    className="px-4 py-2 hover:bg-gray-100"
                  >
                    Create a group
                  </Link>
                  <Link
                    to="/fairness-calculators"
                    className="px-4 py-2 hover:bg-gray-100"
                  >
                    Fairness calculators
                  </Link>
                  <Link to="/support" className="px-4 py-2 hover:bg-gray-100">
                    Contact support
                  </Link>
                  <Link to="/logout" className="px-4 py-2 hover:bg-gray-100">
                    Log out
                  </Link>
                </ul>
              </div>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}

export default DashNav;
