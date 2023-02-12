import React, { useState } from "react";
import { FormGroup, Label, Input } from "reactstrap";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../components/shared/ErrorMessage";
import Button from "../components/shared/Button";
import "../styles/Login.css";

const Login = () => {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    setIsLoading(true);
    console.log("button pressed");
    e.preventDefault();
    // Call your API to handle the login here
    fetch(apiUrl + "/users/login/", {
      method: "POST",
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => {
        if (res.status === 200) {
          console.log("received 200");
          return res.json().then((res) => {
            setIsLoading(false);
            localStorage.setItem("token", res.token);
            navigate("/");
          });
        } else if (res.status === 404) {
          console.log("received 404");
          return res.json().then((res) => {
            setIsLoading(false);
            setError(res.detail);
          });
        } else {
          throw Error("An unknown error occurred");
        }
      })
      .catch((error) => {
        setIsLoading(false);
        setError(error.message);
      });
  };

  console.log(error);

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
      <div className="error-login">
        <ErrorMessage error={error} testid="error-login" />
      </div>
      <div className="button-login">
        <Button
          onClick={handleSubmit}
          children="Login"
          testid="button-login"
          isLoading={isLoading}
        ></Button>
      </div>
    </div>
  );
};

export default Login;
