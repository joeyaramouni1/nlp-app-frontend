import React from "react";
import NavBar from "../components/NavBar";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

describe("NavBar", () => {
  let getByText;
  beforeEach(() => {
    ({ getByText } = render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>
    ));
  });
  it("renders correctly", () => {
    expect(getByText("Text Analysis")).toBeInTheDocument();
    expect(getByText("Login")).toBeInTheDocument();
    expect(getByText("Sign Up")).toBeInTheDocument();
  });
});
