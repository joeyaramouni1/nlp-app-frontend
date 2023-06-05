import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { rest } from "msw";
import { setupServer } from "msw/node";
import Feedback from "../components/Feedback";
import { MemoryRouter } from "react-router-dom";

// Define API mocking
const server = setupServer(
  rest.post("/feedback", (req, res, ctx) => {
    return res(ctx.status(200));
  })
);

// Enable API mocking before tests
beforeAll(() => server.listen());
// Reset any runtime request handlers
afterEach(() => server.resetHandlers());
// Clean up once the tests are done
afterAll(() => server.close());

describe("<Feedback />", () => {
  it("should render feedback form", () => {
    const { getByLabelText } = render(
      <MemoryRouter>
        <Feedback />
      </MemoryRouter>
    );
    const textarea = getByLabelText(/feedback/i);
    expect(textarea).toBeInTheDocument();
  });

  it("handles unsuccessful feedback submission", async () => {
    server.use(
      rest.post("/feedback", (req, res, ctx) => {
        return res(ctx.status(500));
      })
    );

    const { getByLabelText, getByRole, findByText } = render(
      <MemoryRouter>
        <Feedback />
      </MemoryRouter>
    );
    const textarea = getByLabelText(/feedback/i);
    const submitButton = getByRole("button", { name: /submit/i });

    fireEvent.change(textarea, { target: { value: "Test feedback" } });
    fireEvent.click(submitButton);

    const errorMessage = await findByText(
      "There was an issue submitting your feedback. Please try again later."
    );
    expect(errorMessage).toBeInTheDocument();
  });
});
