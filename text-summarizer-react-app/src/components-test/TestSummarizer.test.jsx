import React from "react";
import { render, fireEvent, act } from "@testing-library/react";
import TextSummarizer from "../components/TextSummarizer";
import { MemoryRouter } from "react-router-dom";

describe("TextSummarizer", () => {
  // Test 1: Check if the component renders correctly
  test("renders correctly", () => {
    const { getByLabelText } = render(
      <MemoryRouter>
        <TextSummarizer />
      </MemoryRouter>
    );
    const input = getByLabelText("Enter Paragraph");
    expect(input).toBeInTheDocument();
  });

  // Test 2: Check if the component handles input correctly
  test("handles input correctly", async () => {
    const { getByLabelText } = render(
      <MemoryRouter>
        <TextSummarizer />
      </MemoryRouter>
    );
    expect(textInput.value).toBe("");

    const input = getByLabelText("Enter Paragraph");
    await act(async () => {
      fireEvent.change(input, { target: { value: "Test input" } });
    });
    expect(input.value).toBe("Test input");
  });

  // Test 3: Check if the button works as expected
  test("should display the summary when the request is successful", async () => {
    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 200,
      json: () => Promise.resolve({ summary: "This is a summary" }),
    });
    global.fetch = mockFetch;
    const { getByLabelText, getByText } = render(
      <MemoryRouter>
        <TextSummarizer />
      </MemoryRouter>
    );
    const button = getByText("Summarize");
    const textOutput = getByLabelText("Summary");

    // Test button click
    await act(async () => {
      fireEvent.click(button);
    });
    expect(mockFetch).toBeCalled();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(textOutput.value).toBe("This is a summary");
  });
});
