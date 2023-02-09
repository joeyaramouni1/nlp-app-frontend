import React, { useState } from "react";
import { Form, FormGroup, Label, Input, Button } from "reactstrap";
import { useNavigate } from "react-router-dom";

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
          return res.json().then((res) => {
            localStorage.setItem("token", res.token);
            navigate("/");
          });
        } else if (res.status === 404) {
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

  return (
    <div data-testid="login-form" className="login-form">
      <h2>Login</h2>
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label for="email">Email</Label>
          <Input
            data-testid="email-input"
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
            data-testid="password-input"
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            onChange={handleChange}
          />
        </FormGroup>
        {error && (
          <p data-testid="error-message" className="error">
            {error}
          </p>
        )}
        <Button data-testid="submit-button" color="primary">
          Login
        </Button>
      </Form>
    </div>
  );
};

export default Login;
