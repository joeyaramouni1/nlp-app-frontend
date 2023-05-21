import FetchSummaryData from "../../components/api/FetchSummaryData";
import { setup, testApiCall } from "../utils/fetchData";

describe("FetchCSummaryData component", () => {
  it("renders correctly", () => {
    const { container } = setup(FetchSummaryData);
    expect(container).toBeTruthy();
  });

  it("displays error message", () => {
    const { getByText } = setup(FetchSummaryData, { error: "Error message" });
    expect(getByText("Error message")).toBeInTheDocument();
  });

  it("does not display error message", () => {
    const { queryByText } = setup(FetchSummaryData);
    expect(queryByText("Error message")).not.toBeInTheDocument();
  });

  // it("fetches data and calls onResult with 200 status", async () => {
  //   await testApiCall(
  //     FetchSummaryData,
  //     200,
  //     "Here is the summary",
  //     "",
  //     "summary",
  //     "Summarize"
  //   );
  // });

  // it("fetches data and calls onResult with 400 status", async () => {
  //   await testApiCall(
  //     FetchSummaryData,
  //     400,
  //     "",
  //     "received an error",
  //     "summary",
  //     "Summarize"
  //   );
  // });
});
