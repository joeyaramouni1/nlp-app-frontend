import { render, fireEvent, waitFor, act } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import QuestionAnswering from "../components/QuestionAnswering";
import { MemoryRouter } from "react-router-dom";

describe("QuestionAnswering", () => {
  let getByLabelText;
  let getByTestId;
  let getByText;

  beforeEach(() => {
    ({ getByLabelText, getByTestId, getByText } = render(
      <MemoryRouter>
        <QuestionAnswering />
      </MemoryRouter>
    ));
  });

  let originalFetch;
  beforeAll(() => {
    originalFetch = global.fetch;
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  test("renders input fields for text and question", () => {
    expect(getByLabelText("Enter Paragraph")).toBeInTheDocument();
    expect(getByLabelText("Enter Question")).toBeInTheDocument();
  });

  test("updates state when input fields are changed", () => {
    const textInput = getByLabelText("Enter Paragraph");
    const questionInput = getByLabelText("Enter Question");

    fireEvent.change(textInput, { target: { value: "This is a test" } });
    fireEvent.change(questionInput, { target: { value: "What is this?" } });

    expect(textInput.value).toBe("This is a test");
    expect(questionInput.value).toBe("What is this?");
  });

  test("displays loading spinner when button is clicked", async () => {
    const button = getByText("Answer");
    fireEvent.click(button);
    await waitFor(() => getByTestId("spinner"));
  });

  test("displays answer when input is valid", async () => {
    // simulate valid input
    const textInput = getByLabelText("Enter Paragraph");
    const questionInput = getByLabelText("Enter Question");
    fireEvent.change(textInput, {
      target: { value: "This is a valid paragraph." },
    });
    fireEvent.change(questionInput, { target: { value: "What is this?" } });
    const button = getByText("Answer");

    const mockFetch = jest.fn().mockResolvedValueOnce({
      status: 200,
      json: () => Promise.resolve({ answer: "<p>This is a valid answer.</p>" }),
    });

    global.fetch = mockFetch;

    // Test button click
    await act(async () => {
      fireEvent.click(button);
    });
    expect(mockFetch).toBeCalled();
    await new Promise((resolve) => setTimeout(resolve, 0));

    const htmlOutput = getByTestId("answer");
    expect(htmlOutput.innerHTML).toBe("<p>This is a valid answer.</p>");
  });
});
