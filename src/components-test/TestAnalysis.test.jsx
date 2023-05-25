import React from "react";
import { render, fireEvent, act } from "@testing-library/react";
import TextAnalysis from "../components/TextAnalysis";
import { MemoryRouter } from "react-router-dom";

describe("TextAnalysis", () => {
  let getByLabelText;
  let getByText;

  beforeEach(() => {
    ({ getByLabelText, getByText } = render(
      <MemoryRouter>
        <TextAnalysis />
      </MemoryRouter>
    ));
  });
  // Test 1: Check if the component renders correctly
  test("renders correctly", () => {
    const input = getByLabelText("Enter Paragraph or Article Link");
    expect(input).toBeInTheDocument();
  });

  // Test 2: Check if the component handles input correctly
  test("handles input correctly", async () => {
    expect(textInput.value).toBe("");

    const input = getByLabelText("Enter Paragraph or Article Link");
    await act(async () => {
      fireEvent.change(input, { target: { value: "Test input" } });
    });
    expect(input.value).toBe("Test input");
  });

  // Test 3: Check if the summary works as expected
  // test("should display the summary when the request is successful", async () => {
  //   const mockFetch = jest.fn().mockResolvedValueOnce({
  //     status: 200,
  //     json: () => Promise.resolve({ summary: "This is a summary" }),
  //   });
  //   global.fetch = mockFetch;
  //   const button = getByText("Summarize");
  //   const textOutput = getByLabelText("Summary");

  //   // Test button click
  //   await act(async () => {
  //     fireEvent.click(button);
  //   });
  //   expect(mockFetch).toBeCalled();
  //   await new Promise((resolve) => setTimeout(resolve, 0));
  //   expect(textOutput.value).toBe("This is a summary");
  // });
});
