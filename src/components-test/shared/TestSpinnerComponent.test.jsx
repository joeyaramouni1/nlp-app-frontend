import React from "react";
import { render } from "@testing-library/react";
import SpinnerComponent from "../../components/shared/SpinnerComponent";

describe("SpinnerComponent", () => {
  it("renders spinner when isLoading is true", () => {
    const testid = "spinner";
    const { getByTestId } = render(
      <SpinnerComponent isLoading={true} testid={testid} />
    );
    const spinner = getByTestId(testid);

    expect(spinner).toBeInTheDocument();
  });

  it("does not render anything when isLoading is false", () => {
    const { queryByTestId } = render(<SpinnerComponent isLoading={false} />);

    expect(queryByTestId("spinner")).not.toBeInTheDocument();
  });
});
