import React from "react";
import HomePage from "../components/HomePage";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

describe("HomePage", () => {
  let getByText;

  beforeEach(() => {
    ({ getByText } = render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    ));
  });
  it("renders correctly", () => {
    expect(getByText("Welcome to Text Analysis")).toBeInTheDocument();
    expect(
      getByText("This is an app that will help you analyze text")
    ).toBeInTheDocument();
    expect(
      getByText(
        "It will allow you to summarize text, answer questions, convert video to text, and more!"
      )
    ).toBeInTheDocument();
    expect(getByText("Get Started")).toBeInTheDocument();
  });

  it('contains a header with the text "Welcome to Text Analysis"', () => {
    const header = getByText("Welcome to Text Analysis");
    expect(header.tagName).toEqual("H1");
    expect(header).toBeInTheDocument();
  });

  it('contains a button with the text "Get Started"', () => {
    const button = getByText("Get Started");
    expect(button.tagName).toEqual("A");
    expect(button).toHaveAttribute("href", "/summarize");
    expect(button).toBeInTheDocument();
  });
});
