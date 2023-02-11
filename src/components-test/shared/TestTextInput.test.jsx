import React from "react";
import { render, fireEvent } from "@testing-library/react";
import TextInput from "../../components/shared/TextInput";

describe("TextInput component", () => {
  it("renders without crashing", () => {
    render(<TextInput />);
  });

  it("renders a label", () => {
    const { getByText } = render(<TextInput label="Test label" />);
    const labelElement = getByText("Test label");
    expect(labelElement).toBeInTheDocument();
  });

  it("renders a textarea", () => {
    const { getByTestId } = render(<TextInput testid="textarea" />);
    const textareaElement = getByTestId("textarea");
    expect(textareaElement).toBeInTheDocument();
  });

  it("has a specified value", () => {
    const { getByTestId } = render(
      <TextInput value="Test value" testid="textarea" onChange={() => {}} />
    );
    const textareaElement = getByTestId("textarea");
    expect(textareaElement.value).toBe("Test value");
  });
});
