import React from "react";
import { render, cleanup } from "@testing-library/react";
import TextOutput from "../../components/shared/TextOutput";

describe("TextOutput", () => {
  afterEach(cleanup);

  it("renders label and textarea with given value", () => {
    const label = "Test label";
    const value = "Test value";
    const testid = "text-output";
    const { getByTestId, getByText } = render(
      <TextOutput label={label} value={value} testid={testid} />
    );
    const textarea = getByTestId(testid);
    expect(textarea).toHaveValue(value);
    expect(getByText(label)).toBeInTheDocument();
  });

  it("renders label and textarea with correct number of rows", () => {
    const rows = "5";
    const testid = "text-output";
    const { getByTestId } = render(<TextOutput rows={rows} testid={testid} />);
    const textarea = getByTestId("text-output");
    expect(textarea).toHaveAttribute("rows", rows);
  });
});
