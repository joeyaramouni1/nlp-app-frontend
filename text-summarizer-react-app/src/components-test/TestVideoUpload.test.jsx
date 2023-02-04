import React from "react";
import { render, fireEvent, act } from "@testing-library/react";
import VideoUploader from "../components/VideoUpload";
import { MemoryRouter } from "react-router-dom";
import jwtDecode from "jwt-decode";

describe("VideoUpload", () => {
  let getByTestId;
  let getByText;

  beforeEach(() => {
    ({ getByText, getByTestId } = render(
      <MemoryRouter>
        <VideoUploader />
      </MemoryRouter>
    ));
  });

  it("should display the file input and upload button", () => {
    expect(getByTestId("file")).toBeInTheDocument();
    expect(getByText("Convert")).toBeInTheDocument();
  });

  it("should update the file state when a file is selected", () => {
    const fileInput = getByTestId("file");
    fireEvent.change(fileInput, {
      target: { files: [new File([], "video.mp4", { type: "video/mp4" })] },
    });
    expect(fileInput.files).toHaveLength(1);
    expect(fileInput.files[0].name).toBe("video.mp4");
  });

  it("should display the text output of the uploaded file", async () => {
    // mock the token
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
    localStorage.setItem("token", token);

    // mock the decoded content of the token
    jest.spyOn(jwtDecode, "default").mockImplementation(() => ({ sub: 123 }));

    // mock fetch call
    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 200,
      json: () => Promise.resolve({ convert: "This is the conversion" }),
    });
    global.fetch = mockFetch;

    const uploadButton = getByText("Convert");
    const textOutput = getByTestId("convert-output");

    await act(async () => {
      fireEvent.click(uploadButton);
    });
    expect(mockFetch).toBeCalled();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(textOutput.value).toBe("This is the conversion");
  });

  it("should display an error message if the upload fails", async () => {
    const uploadButton = getByText("Convert");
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
