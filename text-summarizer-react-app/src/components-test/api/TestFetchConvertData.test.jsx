import FetchConvertData from "../../components/api/FetchConvertData";
import { setup, testApiCall } from "../utils/fetchData";

describe("FetchConvertData component", () => {
  it("renders correctly", () => {
    const { container } = setup(FetchConvertData);
    expect(container).toBeTruthy();
  });

  it("displays error message", () => {
    const { getByText } = setup(FetchConvertData, { error: "Error message" });
    expect(getByText("Error message")).toBeInTheDocument();
  });

  it("does not display error message", () => {
    const { queryByText } = setup(FetchConvertData);
    expect(queryByText("Error message")).not.toBeInTheDocument();
  });

  it("fetches data and calls onResult with 200 status", async () => {
    await testApiCall(
      FetchConvertData,
      200,
      "Here is the converion",
      "",
      "convert",
      "Convert"
    );
  });

  it("fetches data and calls onResult with 400 status", async () => {
    await testApiCall(
      FetchConvertData,
      400,
      "",
      "received an error",
      "convert",
      "Convert"
    );
  });
});
