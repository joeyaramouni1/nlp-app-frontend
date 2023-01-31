import React from "react";
import { render, fireEvent } from "@testing-library/react";
import Button from "../../components/shared/Button";

describe("Button component", () => {
  it("renders with children", () => {
    const { getByText } = render(<Button>Click me</Button>);
    expect(getByText("Click me")).toBeInTheDocument();
  });

  it("calls onClick prop when clicked", () => {
    const onClick = jest.fn();
    const { getByText } = render(<Button onClick={onClick}>Click me</Button>);
    fireEvent.click(getByText("Click me"));
    expect(onClick).toHaveBeenCalled();
  });

  it("has data-testid attribute", () => {
    const { getByTestId } = render(
      <Button testid="button-test">Click me</Button>
    );
    expect(getByTestId("button-test")).toBeInTheDocument();
  });
});
