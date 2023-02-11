import React from "react";
import { render } from "@testing-library/react";
import ErrorMessage from "../../components/shared/ErrorMessage";

describe("ErrorMessage", () => {
  it("renders error message when error is passed", () => {
    const error = "Something went wrong";
    const testid = "error-message";
    const { getByTestId } = render(
      <ErrorMessage error={error} testid={testid} />
    );
    const errorMessage = getByTestId(testid);

    expect(errorMessage).toBeInTheDocument();
    expect(errorMessage.textContent).toBe(error);
  });

  it("does not render anything when no error is passed", () => {
    const { queryByTestId } = render(<ErrorMessage />);

    expect(queryByTestId("error-message")).not.toBeInTheDocument();
  });
});
