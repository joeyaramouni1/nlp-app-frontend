import jwtDecode from "jwt-decode";
import { useNavigate } from "react-router";
import { useEffect } from "react";

function checkToken() {
  const token = localStorage.getItem("token");
  if (!token) {
    return false;
  }
  const decodedToken = jwtDecode(token);
  const exp = decodedToken.exp;
  const currentTime = new Date().getTime() / 1000;
  return exp > currentTime;
}

function withAuth(WrappedComponent) {
  return function AuthHOC(props) {
    const navigate = useNavigate();

    useEffect(() => {
      if (!checkToken()) {
        navigate("/login");
        return;
      }
    });

    return <WrappedComponent {...props} />;
  };
}

export { checkToken, withAuth };
