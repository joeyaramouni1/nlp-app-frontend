import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import jwtDecode from "jwt-decode";

function withAuth(WrappedComponent) {
  return function AuthHOC(props) {
    const navigate = useNavigate();

    useEffect(() => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      const decodedToken = jwtDecode(token);
      const exp = decodedToken.exp;
      const currentTime = new Date().getTime() / 1000;
      if (exp < currentTime) {
        navigate("/login");
      }
    }, []);
    console.log("Token is available and is not expired");

    return <WrappedComponent {...props} />;
  };
}

export default withAuth;
