import axios from "axios";
import { useEffect, useState } from "react";
import { createContext } from "react";

export const AuthContext = createContext({
  userData:null,
  setUserData:()=>{},
  loading:true,
});


export const UserInfoProvider = ({children}) => {
  const [userData,setUserData] = useState(null);
  const [loading,setLoading] = useState(true);
  
    useEffect(() => {
      const fetchUser = async () => {
        try {
          const res = await axios.get("/api/v1/users/get-user-data",{
            withCredentials:true,
          })
          setUserData(res.data.data)
        } catch (error) {
          setUserData(null)
        }finally{
          setLoading(false)
        }
      };
      fetchUser();
    }, []);
    

  return (
    <div>
        <AuthContext.Provider value={{userData,setUserData,loading}}>{children}</AuthContext.Provider>
    </div>
  )
}
