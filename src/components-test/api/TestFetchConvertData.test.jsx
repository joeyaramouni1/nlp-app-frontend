import FetchConvertData from "../../components/api/FetchConvertData";
import { setup, testApiCall } from "../utils/fetchData";

describe("FetchConvertData component", () => {
  it("renders correctly", () => {
    const { container } = setup(FetchConvertData);
    expect(container).toBeTruthy();
  });

  it("fetches data and calls onResult with 200 status", async () => {
    await testApiCall(
      FetchConvertData,
      200,
      "Here is the converion",
      "",
      "convert",
      "Convert",
      { youtubeLink: "youtube.com" }
    );
  });

  it("displays an error message if neither a file nor a YouTube link is provided", async () => {
    await testApiCall(
      FetchConvertData,
      400,
      "",
      "Please either upload a video file or provide a YouTube link",
      "convert",
      "Convert"
    );
  });

  it("displays an error message if both a file and a YouTube link are provided", async () => {
    await testApiCall(
      FetchConvertData,
      400,
      "",
      "Please either upload a video file or provide a YouTube link",
      "convert",
      "Convert",
      { file: {}, youtubeLink: "youtube.com" }
    );
  });
});
