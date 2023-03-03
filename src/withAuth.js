import { useNavigate } from "react-router";
import { useEffect } from "react";

function checkToken() {
  const apiUrl = process.env.REACT_APP_API_URL;
  fetch(apiUrl + "/is_authenticated", {
    credentials: "include",
  })
    .then((response) => {
      if (response.status === 200) {
        localStorage.setItem("isLoggedIn", true);
      } else if (response.status === 401) {
        localStorage.setItem("isLoggedIn", false);
      } else {
        localStorage.setItem("isLoggedIn", false);
        throw new Error("An unknown error occurred");
      }
    })
    .catch((error) => {
      console.log(error.message);
    });

  return;
}

function withAuth(WrappedComponent) {
  return function AuthHOC(props) {
    const navigate = useNavigate();

    useEffect(() => {
      checkToken();
      if (
        !localStorage.getItem("isLoggedIn") ||
        localStorage.getItem("isLoggedIn") === "false"
      ) {
        navigate("/login");
      }
    }, [navigate]);

    return <WrappedComponent {...props} />;
  };
}

export { checkToken, withAuth };
