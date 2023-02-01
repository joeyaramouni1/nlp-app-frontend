import React from "react";
import { render, screen } from "@testing-library/react";
import HtmlOutput from "../../components/shared/HtmlOutput";

describe("HtmlOutput", () => {
  it("should render the HTML content when it is provided", () => {
    const html = "<p>Answer: 42</p>";
    const testid = "Answer";
    render(<HtmlOutput html={html} testid={testid} />);
    const el = screen.getByTestId(testid);
    expect(el).toBeInTheDocument();
    expect(el.innerHTML).toBe(html);
  });

  it("should not render anything when no HTML content is provided", () => {
    render(<HtmlOutput html={null} testid="Answer" />);
    const el = screen.queryByTestId("Answer");
    expect(el).toBeNull();
  });
});
