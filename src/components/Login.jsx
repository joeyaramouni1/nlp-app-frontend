import React, { useState } from "react";
import { FormGroup, Label, Input } from "reactstrap";
import { useNavigate } from "react-router-dom";
import Button from "../components/shared/Button";
import "../styles/Login.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ReactGA from "react-ga4";

const Login = () => {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const showError = (message) => {
    toast.error(message, {
      position: "top-right",
      autoClose: 25000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const handleResult = (response) => {
    if (response.status === 200) {
      response.json().then(() => {
        setIsLoading(false);
        localStorage.setItem("isLoggedIn", true);
        navigate("/");
      });
    } else if (response.status === 404) {
      response.json().then((res) => {
        setIsLoading(false);
        showError(res.detail);
      });
    } else {
      throw Error("An unknown error occurred");
    }
  };

  const handleSubmit = (e) => {
    ReactGA.event({
      category: "User",
      action: "Clicked login button",
      label: "Button Label",
    });
    setIsLoading(true);
    e.preventDefault();
    // Call your API to handle the login here
    fetch(apiUrl + "/users/login/", {
      method: "POST",
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    })
      .then((res) => handleResult(res))
      .catch((error) => {
        setIsLoading(false);
        showError(error.message);
      });
  };

  const handleSignupClick = () => {
    navigate("/users");
  };

  return (
    <div data-testid="parent-login" className="parent-login">
      <div className="title-login">
        <h2>Login</h2>
      </div>
      <div className="credentials-login">
        <FormGroup>
          <Label for="email">Email</Label>
          <Input
            data-testid="email-login"
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            onChange={handleChange}
          />
        </FormGroup>
        <FormGroup>
          <Label for="password">Password</Label>
          <Input
            data-testid="password-login"
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            onChange={handleChange}
          />
        </FormGroup>
      </div>
      <div className="button-login">
        <Button
          onClick={handleSubmit}
          children="Login"
          testid="button-login"
          isLoading={isLoading}
        ></Button>
        <div className="signup-link-container-login">
          <p>
            Not a member? Sign up{" "}
            <span className="signup-link-login" onClick={handleSignupClick}>
              here
            </span>
          </p>
        </div>
      </div>
      <ToastContainer position="top-right" />
    </div>
  );
};

export default Login;
