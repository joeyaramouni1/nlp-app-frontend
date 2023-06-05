import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import Feedback from "../components/Feedback";
import { toast } from "react-toastify";
import "@testing-library/jest-dom/extend-expect";

jest.mock("react-toastify", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
  ToastContainer: () => <div>Toast Container</div>,
}));

test("feedback form handles successful feedback submission", async () => {
  global.fetch = jest.fn(() => Promise.resolve({ status: 200 }));

  const apiUrl = process.env.REACT_APP_API_URL;
  const { getByLabelText, getByRole } = render(<Feedback />);

  const textarea = getByLabelText("Feedback");
  fireEvent.change(textarea, { target: { value: "Test feedback" } });
  expect(textarea.value).toBe("Test feedback");

  const button = getByRole("button");
  fireEvent.click(button);

  await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));
  expect(global.fetch).toHaveBeenCalledWith(
    apiUrl + "/feedback",
    expect.anything()
  );

  await waitFor(() =>
    expect(toast.success).toHaveBeenCalledWith(
      "Feedback submitted successfully!"
    )
  );
});

test("feedback form handles unsuccessful feedback submission", async () => {
  global.fetch = jest.fn(() => Promise.reject());

  const { getByLabelText, getByRole } = render(<Feedback />);

  const textarea = getByLabelText("Feedback");
  fireEvent.change(textarea, { target: { value: "Test feedback" } });

  const button = getByRole("button");
  fireEvent.click(button);

  await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));

  await waitFor(() =>
    expect(toast.error).toHaveBeenCalledWith(
      "There was an issue submitting your feedback. Please try again later."
    )
  );
});
