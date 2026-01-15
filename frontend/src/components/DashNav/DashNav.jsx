import React from 'react'
import { useContext } from 'react';
import { AuthContext } from '../../context/UserInfoProvider';
import { Link, useLocation, useNavigate } from 'react-router-dom';


function DashNav({color,height,h2Color,imgWidh="10",h2Height="xl"}) {
  const location = useLocation();
    const {userData,setUserData} = useContext(AuthContext);
  console.log(userData);
  return (
    <div>
        
        <nav className={`w-full h-13 flex justify-between px-40 items-center bg-${color}`}>
        <div className={`flex h-${height} items-center gap-2`}>
          <img className={`h-full w-${imgWidh}`}src="/logo.png" alt="" />
          <h2 className={`text-${h2Height} text-${h2Color} font-bold`}>Splitwise</h2>
        </div>
        <div className="flex h-[76%] items-center gap-2">
          {
            location.pathname == "/calculator" &&
          <Link to={"/dashboard"}>Home</Link>
          }
          <img
          className="rounded-full h-full"
            src="https://s3.amazonaws.com/splitwise/uploads/user/default_avatars/avatar-ruby17-50px.png"
            alt=""
          />
          <h3>{userData?.name}</h3>
        </div>
      </nav>
    </div>
  )
}

export default DashNav