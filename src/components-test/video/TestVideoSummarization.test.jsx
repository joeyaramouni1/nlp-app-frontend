import React from "react";
import { render, waitFor } from "@testing-library/react";
import VideoSummarization from "../../components/video/VideoSummarization";
import { MemoryRouter } from "react-router-dom";

describe("<VideoSummarization />", () => {
  it("should not render input/output if textOutput is empty", () => {
    const { queryByTestId } = render(
      <MemoryRouter>
        <VideoSummarization />
      </MemoryRouter>
    );
    expect(queryByTestId("summary-output")).toBeNull();
  });

  it("should render input/output if textOutput is not empty", () => {
    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 200,
      json: () =>
        Promise.resolve({
          expectedResult: {
            answer: "here is the summary",
          },
        }),
    });
    global.fetch = mockFetch;

    const { queryByTestId } = render(
      <MemoryRouter>
        <VideoSummarization textOutput="text" />
      </MemoryRouter>
    );
    waitFor(() => {
      expect(queryByTestId("summary-output")).not.toBeNull();
    });
  });
});
