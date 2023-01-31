import React from "react";
import FetchConvertData from "../../components/api/FetchConvertData";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const setup = (props = {}) => {
  const defaultProps = {
    file: "",
    error: "",
  };
  const renderProps = { ...defaultProps, ...props };
  return render(
    <MemoryRouter>
      <FetchConvertData {...renderProps} />
    </MemoryRouter>
  );
};

const testApiCall = (status, expectedResult, expectedError = "") => {
  const mockFetch = jest.fn().mockResolvedValueOnce({
    status: status,
    json: () =>
      Promise.resolve(
        expectedResult ? { convert: expectedResult } : { detail: expectedError }
      ),
  });
  global.fetch = mockFetch;

  const onResult = jest.fn();

  const { getByText } = setup({
    onResult,
  });

  const button = getByText("Upload");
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
    await testApiCall(200, "mocked conversion", "");
  });

  it("fetches data and calls onResult with 400 status", async () => {
    await testApiCall(400, "", "received error");
  });
});
