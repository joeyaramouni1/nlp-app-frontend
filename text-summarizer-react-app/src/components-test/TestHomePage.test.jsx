import React from "react";
import HomePage from "../components/HomePage";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

describe("HomePage", () => {
  let getByText;

  beforeEach(() => {
    ({ getByLabelText, getByTestId, getByText } = render(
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
        "It will allow you to summarize text, answer questions, and more!"
      )
    ).toBeInTheDocument();
    expect(getByText("Start Analyzing")).toBeInTheDocument();
  });

  it('contains a header with the text "Welcome to Text Analysis"', () => {
    const header = getByText("Welcome to Text Analysis");
    expect(header.tagName).toEqual("H1");
    expect(header).toBeInTheDocument();
  });

  it('contains a button with the text "Start Analyzing"', () => {
    const button = getByText("Start Analyzing");
    expect(button.tagName).toEqual("A");
    expect(button).toHaveAttribute("href", "/summarize");
    expect(button).toBeInTheDocument();
  });
});
