import React from "react";
import { render, fireEvent, act } from "@testing-library/react";
import VideoAnalysis from "../../components/video/VideoAnalysis";
import { MemoryRouter } from "react-router-dom";

describe("VideoAnalysis", () => {
  let getByTestId;
  let getByText;
  let fileInput;

  beforeEach(() => {
    ({ getByText, getByTestId } = render(
      <MemoryRouter>
        <VideoAnalysis />
      </MemoryRouter>
    ));
    fileInput = getByTestId("file");
    fireEvent.change(fileInput, {
      target: { files: [new File([], "video.mp4", { type: "video/mp4" })] },
    });
  });

  it("should display the file input and upload button", () => {
    expect(getByTestId("file")).toBeInTheDocument();
    expect(getByText("Convert")).toBeInTheDocument();
  });

  it("should update the file state when a file is selected", () => {
    expect(fileInput.files).toHaveLength(1);
    expect(fileInput.files[0].name).toBe("video.mp4");
  });

  // it("should display the text output of the uploaded file", async () => {
  //   // mock fetch call
  //   const mockFetch = jest.fn().mockResolvedValueOnce({
  //     status: 200,
  //     json: () => Promise.resolve({ convert: "This is the conversion" }),
  //   });
  //   global.fetch = mockFetch;

  //   const uploadButton = getByText("Convert");
  //   const textOutput = getByTestId("convert-output");

  //   await act(async () => {
  //     fireEvent.click(uploadButton);
  //   });
  //   expect(mockFetch).toBeCalled();
  //   await new Promise((resolve) => setTimeout(resolve, 0));
  //   expect(textOutput.value).toBe("This is the conversion");
  // });

  // it("should display an error message if the upload fails", async () => {
  //   const uploadButton = getByText("Convert");
  //   const mockFetch = jest.fn().mockResolvedValueOnce({
  //     status: 400,
  //     json: () => Promise.resolve({ detail: "Error during conversion" }),
  //   });
  //   global.fetch = mockFetch;

  //   await act(async () => {
  //     fireEvent.click(uploadButton);
  //   });
  //   expect(mockFetch).toBeCalled();
  //   await new Promise((resolve) => setTimeout(resolve, 0));
  //   const error = getByTestId("error-message");
  //   expect(error).toBeInTheDocument();
  //   expect(error.textContent).toBe("Error during conversion");
  // });
});
