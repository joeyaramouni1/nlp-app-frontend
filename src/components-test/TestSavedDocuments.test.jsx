import React from "react";
import { render, unmountComponentAtNode } from "react-dom";
import { act } from "react-dom/test-utils";
import SavedDocuments from "../components/SavedDocuments";
import { mockToken } from "./utils/mockToken";
import { MemoryRouter } from "react-router-dom";

const setFetchMock = (items) => {
  global.fetch = jest.fn().mockImplementation(() =>
    Promise.resolve({
      json: () => Promise.resolve(items),
    })
  );
};

describe("SavedDocuments", () => {
  mockToken();
  let container = null;
  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    unmountComponentAtNode(container);
    container.remove();
    container = null;
  });
  it("renders items when there are items", async () => {
    const items = [{ title: "Item 1" }];

    setFetchMock(items);
    act(() => {
      render(
        <MemoryRouter>
          <SavedDocuments />
        </MemoryRouter>,
        container
      );
    });

    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(container.textContent).toContain("Item 1");
  });
  it("renders No Saved Documents when there are no items", async () => {
    const items = [];
    setFetchMock(items);

    act(() => {
      render(
        <MemoryRouter>
          <SavedDocuments />
        </MemoryRouter>,
        container
      );
    });

    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(container.textContent).toContain("No Saved Documents");
  });
});
