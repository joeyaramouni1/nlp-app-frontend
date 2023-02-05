import React from "react";
import { render, waitFor } from "@testing-library/react";
import VideoQA from "../../components/video/VideoQA";
import { MemoryRouter } from "react-router-dom";

describe("<VideoQA />", () => {
  it("should not render input/output if textOutput is empty", () => {
    const { queryByTestId } = render(
      <MemoryRouter>
        <VideoQA />
      </MemoryRouter>
    );
    expect(queryByTestId("question")).toBeNull();
    expect(queryByTestId("answer")).toBeNull();
  });

  it("should render input/output if textOutput is not empty", () => {
    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 200,
      json: () =>
        Promise.resolve({
          expectedResult: {
            answer: "here is the anwer",
          },
        }),
    });
    global.fetch = mockFetch;

    const { queryByTestId } = render(
      <MemoryRouter>
        <VideoQA textOutput="text" />
      </MemoryRouter>
    );
    waitFor(() => {
      expect(queryByTestId("question")).not.toBeNull();
      expect(queryByTestId("answer")).not.toBeNull();
    });
  });
});
