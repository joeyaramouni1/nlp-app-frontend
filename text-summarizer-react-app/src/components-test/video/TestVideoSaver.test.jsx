import React from "react";
import { render } from "@testing-library/react";
import VideoSaver from "../../components/video/VideoSaver";

jest.mock("../../components/api/FetchSaveData", () => {
  return () => <div>mocked FetchSaveData</div>;
});
describe("VideoSaver component", () => {
  it("renders FetchSaveData component with textOutput passed as a prop", async () => {
    const textOutput = "example text";
    const { getByText } = render(<VideoSaver textOutput={textOutput} />);
    expect(getByText("mocked FetchSaveData")).toBeInTheDocument();
  });

  it("does not render FetchSaveData component when textOutput is not provided", () => {
    const { queryByText } = render(<VideoSaver />);
    expect(queryByText("mocked FetchSaveData")).toBeNull();
  });
});
