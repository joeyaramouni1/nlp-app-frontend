import React from "react";
import { render, fireEvent, act } from "@testing-library/react";
import FetchSaveData from "../../components/api/FetchSaveData";
import { MemoryRouter } from "react-router-dom";
import jwtDecode from "jwt-decode";

function setup() {
  // mock the token
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
  localStorage.setItem("token", token);
  // mock the decoded content of the token
  jest.spyOn(jwtDecode, "default").mockImplementation(() => ({ sub: 123 }));
  // mock fetch
  const mockFetch = jest.fn().mockResolvedValueOnce({
    status: 200,
    json: () => Promise.resolve(),
  });
  global.fetch = mockFetch;
  return render(
    <MemoryRouter>
      <FetchSaveData textInput="Some text" />
    </MemoryRouter>
  );
}

describe("FetchSaveData component", () => {
  it("renders the input field and button", () => {
    const { getByPlaceholderText, getByText } = render(
      <MemoryRouter>
        <FetchSaveData textInput="Some text" />
      </MemoryRouter>
    );

    expect(getByPlaceholderText("Enter title")).toBeInTheDocument();
    expect(getByText("Save")).toBeInTheDocument();
  });

  it("displays an error message if the title is empty when saving", async () => {
    const { getByText } = setup();

    const button = getByText("Save");
    fireEvent.click(button);

    const message = await getByText("Please enter a title");
    expect(message).toBeInTheDocument();
  });

  it("displays a confirmation message after successful save", async () => {
    const { getByText, getByPlaceholderText } = setup();
    const titleInput = getByPlaceholderText("Enter title");
    fireEvent.change(titleInput, { target: { value: "My title" } });
    const button = getByText("Save");
    await act(async () => {
      fireEvent.click(button);
    });
    const message = await getByText("Item has been successfully added");
    expect(message).toBeInTheDocument();
  });

  it("displays an error message if the save request fails", async () => {
    global.fetch = jest.fn().mockRejectedValueOnce(new Error("Network error"));

    const { getByPlaceholderText, getByText } = render(
      <MemoryRouter>
        <FetchSaveData textInput="Some text" />
      </MemoryRouter>
    );

    const titleInput = getByPlaceholderText("Enter title");
    fireEvent.change(titleInput, { target: { value: "My title" } });

    const button = getByText("Save");
    await act(async () => {
      fireEvent.click(button);
    });
    const message = await getByText("Network error");
    expect(message).toBeInTheDocument();
  });
});
