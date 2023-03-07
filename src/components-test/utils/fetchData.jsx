import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

function setup(Component, props = {}) {
  const defaultProps = {
    error: "",
  };
  const renderProps = { ...defaultProps, ...props };
  return render(
    <MemoryRouter>
      <Component {...renderProps} />
    </MemoryRouter>
  );
}

function testApiCall(
  Component,
  status,
  expectedResult = "",
  expectedError = "",
  responseKey,
  buttonText,
  props = {}
) {
  const mockFetch = jest.fn().mockResolvedValueOnce({
    status: status,
    json: () =>
      Promise.resolve(
        expectedResult
          ? { [responseKey]: expectedResult }
          : { detail: expectedError }
      ),
  });
  global.fetch = mockFetch;

  const onResult = jest.fn();

  const { getByText } = setup(Component, {
    onResult,
    ...props,
  });

  const button = getByText(buttonText);
  fireEvent.click(button);

  return waitFor(() => {
    expect(onResult).toHaveBeenCalledWith(expectedResult, expectedError);
  });
}

export { setup, testApiCall };
