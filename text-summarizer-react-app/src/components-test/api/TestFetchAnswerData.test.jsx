import React from "react";
import FetchAnswerData from "../../components/api/FetchAnswerData";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const setup = (props = {}) => {
  const defaultProps = {
    textInput: "",
    questionInput: "",
    error: "",
  };
  const renderProps = { ...defaultProps, ...props };
  return render(
    <MemoryRouter>
      <FetchAnswerData {...renderProps} />
    </MemoryRouter>
  );
};

const testApiCall = (status, expectedResult, expectedError = "") => {
  const mockFetch = jest.fn().mockResolvedValueOnce({
    status: status,
    json: () =>
      Promise.resolve(
        expectedResult ? { answer: expectedResult } : { detail: expectedError }
      ),
  });
  global.fetch = mockFetch;

  const onResult = jest.fn();

  const { getByText } = setup({
    onResult,
  });

  const button = getByText("Answer");
  fireEvent.click(button);

  return waitFor(() => {
    expect(onResult).toHaveBeenCalledWith(expectedResult, expectedError);
  });
};

describe("FetchAnswerData component", () => {
  it("renders correctly", () => {
    const { container } = setup();
    expect(container).toMatchSnapshot();
  });

  it("displays error message", () => {
    const { getByText } = setup({ error: "Error message" });
    expect(getByText("Error message")).toBeInTheDocument();
  });

  it("does not display error message", () => {
    const { queryByText } = setup();
    expect(queryByText("Error message")).not.toBeInTheDocument();
  });

  it("fetches data and calls onResult with 200 status", async () => {
    await testApiCall(200, "mocked answer", "");
  });

  it("fetches data and calls onResult with 400 status", async () => {
    await testApiCall(400, "", "received error");
  });
});
