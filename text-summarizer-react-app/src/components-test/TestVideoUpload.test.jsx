import React from "react";
import { render, fireEvent, wait, act } from "@testing-library/react";
import VideoUpload from "../components/VideoUpload";
import { MemoryRouter } from "react-router-dom";

describe("VideoUpload", () => {
  let getByTestId;
  let getByLabelText;
  let getByText;

  beforeEach(() => {
    ({ getByLabelText, getByText, getByTestId } = render(
      <MemoryRouter>
        <VideoUpload />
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

  it("should display the text output of the uploaded file", async () => {
    const fileInput = getByTestId("file");
    fireEvent.change(fileInput, {
      target: { files: [new File([], "video.mp4", { type: "video/mp4" })] },
    });
    const uploadButton = getByText("Upload");

    //mock fetch call
    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 200,
      json: () => Promise.resolve({ convert: "This is the conversion" }),
    });
    global.fetch = mockFetch;

    await act(async () => {
      fireEvent.submit(uploadButton);
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(getByLabelText("Text Output")).toBeInTheDocument();
    // expecting text area output with the converted text
  });

  // it("should display an error message if the upload fails", async () => {
  //   jest.spyOn(global, "fetch").mockRejectedValue(new Error("Upload failed"));
  //   const fileInput = getByTestId("file");
  //   fireEvent.change(fileInput, {
  //     target: { files: [new File([], "video.mp4", { type: "video/mp4" })] },
  //   });
  //   const uploadButton = getByText("Upload");
  //   fireEvent.click(uploadButton);
  //   expect(console.error).toHaveBeenCalledWith(new Error("Upload failed"));
  //   global.fetch.mockRestore();
  // });
});
