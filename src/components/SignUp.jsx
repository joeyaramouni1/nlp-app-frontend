import React, { useState } from "react";
import { FormGroup, Label, Input } from "reactstrap";
import { useNavigate } from "react-router";
import Button from "../components/shared/Button";
import "../styles/SignUp.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ReactGA from "react-ga4";

const Signup = () => {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const navigate = useNavigate();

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

  const handleSignupSuccess = () => {
    setIsLoading(false);
    localStorage.setItem("isLoggedIn", true);
    navigate("/");
  };

  const handleSubmit = (e) => {
    ReactGA.event({
      category: "User",
      action: "Clicked signup button",
      label: "Button Label",
    });
    setIsLoading(true);
    e.preventDefault();
    if (!validateEmail(formData.email)) {
      setIsLoading(false);
      showError("Please enter a valid email address");
    } else if (!isStrongPassword(formData.password)) {
      setIsLoading(false);
      showError(
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character"
      );
    } else if (formData.password !== formData.confirmPassword) {
      setIsLoading(false);
      showError("Password and Confirm Password must match!");
    } else {
      // Call your API to handle the signup here
      fetch(apiUrl + "/users/signup/", {
        method: "POST",
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          confirm_password: formData.confirmPassword,
        }),
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      })
        .then((res) => {
          if (res.status === 200) {
            return res.json().then(() => {
              handleSignupSuccess();
            });
          } else if (res.status === 400 || res.status === 401) {
            return res.json().then((res) => {
              setIsLoading(false);
              showError(res.detail);
            });
          } else {
            throw new Error("An unknown error occurred");
          }
        })
        .catch((error) => {
          setIsLoading(false);
          showError(error.message);
        });
    }
  };

  const validateEmail = (email) => {
    const re =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  };

  const isStrongPassword = (password) => {
    const re =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return re.test(password);
  };

  return (
    <div data-testid="parent-signup" className="parent-signup">
      <div className="title-signup">
        <h2>Signup</h2>
      </div>
      <div className="credentials-signup">
        <FormGroup>
          <Label for="email">Email</Label>
          <Input
            data-testid="email-signup"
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
            data-testid="password-signup"
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            onChange={handleChange}
          />
        </FormGroup>

        <FormGroup>
          <Label for="confirmPassword">Confirm Password</Label>
          <Input
            data-testid="confirm-password-signup"
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            placeholder="Enter your password again"
            onChange={handleChange}
          />
        </FormGroup>
      </div>
      <div className="button-signup">
        <Button
          onClick={handleSubmit}
          children="Signup"
          testid="button-signup"
          isLoading={isLoading}
        ></Button>
      </div>
      <ToastContainer position="top-right" />
    </div>
  );
};

export default Signup;
