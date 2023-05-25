import FetchAnswerData from "../../components/api/FetchAnswerData";
import { setup, testApiCall } from "../utils/fetchData";

describe("FetchAnswerData component", () => {
  it("renders correctly", () => {
    const { container } = setup(FetchAnswerData);
    expect(container).toBeTruthy();
  });

  // it("displays error message", () => {
  //   const { getByText } = setup(FetchAnswerData, { error: "Error message" });
  //   expect(getByText("Error message")).toBeInTheDocument();
  // });

  // it("does not display error message", () => {
  //   const { queryByText } = setup(FetchAnswerData);
  //   expect(queryByText("Error message")).not.toBeInTheDocument();
  // });

  // it("fetches data and calls onResult with 200 status", async () => {
  //   await testApiCall(
  //     FetchAnswerData,
  //     200,
  //     "Here is the answer",
  //     "",
  //     "answer",
  //     "Answer"
  //   );
  // });

  // it("fetches data and calls onResult with 400 status", async () => {
  //   await testApiCall(
  //     FetchAnswerData,
  //     400,
  //     "",
  //     "received an error",
  //     "answer",
  //     "Answer"
  //   );
  // });
});
