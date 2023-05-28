import React from "react";
import VideoDescription from "../../components/video/VideoDescription";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

describe("VideoDescription", () => {
  let getByText;

  beforeEach(() => {
    ({ getByText } = render(
      <MemoryRouter>
        <VideoDescription />
      </MemoryRouter>
    ));
  });

  it("contains a header", () => {
    const header = getByText(
      "Welcome to SummarQ's YouTube Summarization and Q&A AI Tool"
    );
    expect(header.tagName).toEqual("H1");
    expect(header).toBeInTheDocument();
  });
});
