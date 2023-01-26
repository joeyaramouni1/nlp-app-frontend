import React from "react";
import { render, fireEvent, act } from "@testing-library/react";
import VideoUploader from "../components/VideoUpload";
import { MemoryRouter } from "react-router-dom";

describe("VideoUpload", () => {
  let getByTestId;
  let getByText;

  beforeEach(() => {
    ({ getByLabelText, getByText, getByTestId } = render(
      <MemoryRouter>
        <VideoUploader />
      </MemoryRouter>
    ));
  });

  it("should display the file input and upload button", () => {
    expect(getByTestId("file")).toBeInTheDocument();
    expect(getByText("Upload")).toBeInTheDocument();
  });

  it("should update the file state when a file is selected", () => {
    const fileInput = getByTestId("file");
    fireEvent.change(fileInput, {
      target: { files: [new File([], "video.mp4", { type: "video/mp4" })] },
    });
    expect(fileInput.files).toHaveLength(1);
    expect(fileInput.files[0].name).toBe("video.mp4");
  });

  // it("should show a loading message while the file is uploading", async () => {
  //   const fileInput = getByTestId("file");
  //   fireEvent.change(fileInput, {
  //     target: { files: [new File([], "video.mp4", { type: "video/mp4" })] },
  //   });
  //   const uploadButton = getByText("Upload");
  //   fireEvent.click(uploadButton);
  //   expect(getByText("Loading...")).toBeInTheDocument();
  //   await wait(() => expect(getByText("Loading...")).not.toBeInTheDocument());
  // });

  test("should display the text output of the uploaded file", async () => {
    //mock fetch call
    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 200,
      json: () => Promise.resolve({ convert: "This is the conversion" }),
    });
    global.fetch = mockFetch;
    const uploadButton = getByText("Upload");
    const textOutput = getByTestId("text-output");

    await act(async () => {
      fireEvent.click(uploadButton);
    });
    expect(mockFetch).toBeCalled();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(textOutput.value).toBe("This is the conversion");
    // expecting text area output with the converted text
  });

  it("should display an error message if the upload fails", async () => {
    const uploadButton = getByText("Upload");
    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 400,
      json: () => Promise.resolve({ detail: "Error during conversion" }),
    });
    global.fetch = mockFetch;

    await act(async () => {
      fireEvent.click(uploadButton);
    });
    expect(mockFetch).toBeCalled();
    await new Promise((resolve) => setTimeout(resolve, 0));
    const error = getByTestId("error-message");
    expect(error).toBeInTheDocument();
    expect(error.textContent).toBe("Error during conversion");
  });
});
