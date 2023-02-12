import React, { useState } from "react";
import { FormGroup, Label, Input } from "reactstrap";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../components/shared/ErrorMessage";
import Button from "../components/shared/Button";

const Login = () => {
  const apiUrl = process.env.REACT_APP_API_URL;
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
            localStorage.setItem("token", res.token);
            navigate("/");
          });
        } else if (res.status === 404) {
          console.log("received 404");
          return res.json().then((res) => {
            setError(res.detail);
          });
        } else {
          throw Error("An unknown error occurred");
        }
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  console.log(error);

  return (
    <div data-testid="login-form" className="login-form">
      <h2>Login</h2>
      <div className="login-email">
        <FormGroup>
          <Label for="email">Email</Label>
          <Input
            data-testid="login-email"
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            onChange={handleChange}
          />
        </FormGroup>
      </div>
      <div className="login-password">
        <FormGroup>
          <Label for="password">Password</Label>
          <Input
            data-testid="login-password"
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            onChange={handleChange}
          />
        </FormGroup>
      </div>
      <div className="login-error">
        <ErrorMessage error={error} testid="login-error" />
      </div>
      <div className="login-button">
        <Button
          onClick={handleSubmit}
          children="Login"
          testid="login-button"
        ></Button>
      </div>
    </div>
  );
};

export default Login;
