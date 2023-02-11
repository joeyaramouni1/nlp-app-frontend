import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import VideoConverter from "../../components/video/VideoConverter";
import { MemoryRouter } from "react-router-dom";

describe("VideoConverter", () => {
  it("renders the component", () => {
    render(
      <MemoryRouter>
        <VideoConverter />
      </MemoryRouter>
    );

    const fileInput = screen.getByTestId("file");
    const textOutput = screen.getByTestId("convert-output");

    expect(fileInput).toBeInTheDocument();
    expect(textOutput).toBeInTheDocument();
  });

  it("handles file changes", () => {
    render(
      <MemoryRouter>
        <VideoConverter />
      </MemoryRouter>
    );

    const fileInput = screen.getByTestId("file");

    fireEvent.change(fileInput, {
      target: { files: [new File([], "test.txt")] },
    });

    expect(fileInput.files[0].name).toBe("test.txt");
  });
});
