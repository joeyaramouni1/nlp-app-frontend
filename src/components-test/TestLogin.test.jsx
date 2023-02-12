import React from "react";
import { render, fireEvent, act } from "@testing-library/react";
import Login from "../components/Login";
import { MemoryRouter } from "react-router-dom";

describe("Login component", () => {
  let getByTestId;

  beforeEach(() => {
    ({ getByTestId, getByText } = render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    ));
  });

  const createInput = (email, password) => {
    const emailInput = getByTestId("email-login");
    fireEvent.change(emailInput, { target: { value: email } });

    const passwordInput = getByTestId("password-login");
    fireEvent.change(passwordInput, { target: { value: password } });

    return [emailInput, passwordInput];
  };

  it("should render a form", () => {
    const form = getByTestId("parent-login");
    expect(form).toBeInTheDocument();
  });

  it("should update state when email input is changed", () => {
    const emailInput = getByTestId("email-login");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    expect(emailInput.value).toBe("test@example.com");
  });

  it("should get correct error when inputs not valid", async () => {
    const button = getByTestId("button-login");

    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 404,
      json: () => Promise.resolve({ detail: "Incorrect credentials" }),
    });

    global.fetch = mockFetch;

    await act(async () => {
      fireEvent.click(button);
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    const error = getByTestId("error-login");
    expect(error).toBeInTheDocument();
    expect(error.textContent).toBe("Incorrect credentials");
  });
  it("should receive token and redirect to home page when inputs are valid", async () => {
    const button = getByTestId("button-login");

    //mock fetch call
    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 200,
      json: () => Promise.resolve({ token: "This is the token" }),
    });
    global.fetch = mockFetch;

    await act(async () => {
      fireEvent.click(button);
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    //assert that token is saved in local storage
    expect(localStorage.getItem("token")).toBe("This is the token");
  });
});
