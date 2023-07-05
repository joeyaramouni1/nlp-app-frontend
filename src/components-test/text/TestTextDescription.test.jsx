import React from "react";
import TextDescription from "../../components/text/TextDescription";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

describe("TextDescription", () => {
  let getByText;

  beforeEach(() => {
    ({ getByText } = render(
      <MemoryRouter>
        <TextDescription />
      </MemoryRouter>
    ));
  });

  it("contains a header", () => {
    const header = getByText(
      "Welcome to SummarQ, the AI tool for video and text summarization and Q&A"
    );
    expect(header.tagName).toEqual("H1");
    expect(header).toBeInTheDocument();
  });
});
