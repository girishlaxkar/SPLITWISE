import React from "react";
import { useContext } from "react";
import { AuthContext } from "../../context/UserInfoProvider";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function UserProtectWrapper({ children }) {
  const { userData, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  useEffect(() => {
    if (!loading && !userData) {
      navigate("/login", { replace: true });
    }
  }, [userData, loading, navigate]);
  if (loading) {
    return <p>Loading...</p>;
  }

  return <>{children}</>;
}

export default UserProtectWrapper;
