import React from "react";
import { render, fireEvent, act } from "@testing-library/react";
import Signup from "../components/SignUp";
import { MemoryRouter } from "react-router-dom";

describe("Signup component", () => {
  let getByTestId;

  beforeEach(() => {
    ({ getByTestId } = render(
      <MemoryRouter>
        <Signup />
      </MemoryRouter>
    ));
  });

  const createInput = (email, password, confirmPassword) => {
    const emailInput = getByTestId("email-input");
    fireEvent.change(emailInput, { target: { value: email } });

    const passwordInput = getByTestId("password-input");
    fireEvent.change(passwordInput, { target: { value: password } });

    const confirmPasswordInput = getByTestId("confirm-password-input");
    fireEvent.change(confirmPasswordInput, {
      target: { value: confirmPassword },
    });
    return [emailInput, passwordInput, confirmPasswordInput];
  };

  const testInvalidInput = async (
    email,
    password,
    confirmPassword,
    errorMessage
  ) => {
    const button = getByTestId("submit-button");
    const [emailInput, passwordInput, confirmPasswordInput] = createInput(
      email,
      password,
      confirmPassword
    );

    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 400,
      json: () => Promise.resolve({ detail: errorMessage }),
    });

    global.fetch = mockFetch;

    await act(async () => {
      fireEvent.submit(button);
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    const error = getByTestId("error-message");
    expect(error).toBeInTheDocument();
    expect(error.textContent).toBe(errorMessage);
  };
  it("should render a form", () => {
    const form = getByTestId("signup-form");
    expect(form).toBeInTheDocument();
  });

  it("should update state when email input is changed", () => {
    const emailInput = getByTestId("email-input");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    expect(emailInput.value).toBe("test@example.com");
  });

  it("should get correct error when inputs not valid", async () => {
    await testInvalidInput(
      "abcgmail.com",
      "abc",
      "abc",
      "Please enter a valid email address"
    );
    await testInvalidInput(
      "abc@gmail.com",
      "@Abcdefg",
      "@Abcdefg1",
      "Password and Confirm Password must match!"
    );
    await testInvalidInput(
      "abc@gmail.com",
      "abc",
      "abc",
      "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character"
    );
    await testInvalidInput(
      "abc@gmail.com",
      "@Abcdefg1",
      "@Abcdefg1",
      "Email already registered"
    );
  });
  it("should receive token and redirect to home page when inputs are valid", async () => {
    const button = getByTestId("submit-button");
    const [emailInput, passwordInput, confirmPasswordInput] = createInput(
      "abc@gmail.com",
      "@Abcdefg1",
      "@Abcdefg1"
    );

    //mock fetch call
    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 200,
      json: () => Promise.resolve({ token: "This is the token" }),
    });
    global.fetch = mockFetch;

    await act(async () => {
      fireEvent.submit(button);
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    //assert that token is saved in local storage
    expect(localStorage.getItem("token")).toBe("This is the token");
  });
});
