import axios from "axios";
import { useEffect, useState } from "react";
import { createContext } from "react";

export const AuthContext = createContext();


export const UserInfoProvider = ({children}) => {
    const[userData,setUserData] =useState({
      name:"",
      email:"",
    });

  return (
    <div>
        <AuthContext.Provider value={{userData,setUserData}}>{children}</AuthContext.Provider>
    </div>
  )
}
