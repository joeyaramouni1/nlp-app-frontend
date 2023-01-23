import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function withAuth(WrappedComponent) {
  return function AuthHOC(props) {
    const navigate = useNavigate();

    useEffect(() => {
      console.log("Use effect hook is being called");
      console.log(localStorage.getItem("loggedIn"));
      if (!localStorage.getItem("loggedIn")) {
        navigate("/login");
      }
    }, []);

    return <WrappedComponent {...props} />;
  };
}

export default withAuth;
