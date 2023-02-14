import React from "react";
import { render, unmountComponentAtNode } from "react-dom";
import { act } from "react-dom/test-utils";
import SavedDocuments from "../components/SavedDocuments";
import { mockToken } from "./utils/mockToken";
import { MemoryRouter } from "react-router-dom";

const setFetchMock = (items) => {
  global.fetch = jest.fn().mockImplementationOnce(() =>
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

  it("deletes an item when delete button is clicked", async () => {
    const items = [
      { id: 1, title: "Item 1" },
      { id: 2, title: "Item 2" },
    ];
    setFetchMock(items);

    // Mock the second fetch request to return a 200 status
    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        status: 200,
      })
    );

    act(() => {
      render(
        <MemoryRouter>
          <SavedDocuments />
        </MemoryRouter>,
        container
      );
    });

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Click the delete button for the first item
    const deleteButton = container.querySelector(".item-delete");
    act(() => {
      deleteButton.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    // Wait for the delete request to complete
    await new Promise((resolve) => setTimeout(resolve, 0));

    // Check that the item has been removed from the list
    const itemTitles = container.querySelectorAll("h3");
    expect(itemTitles.length).toBe(1);
    expect(itemTitles[0].textContent).toBe("Item 2");
  });
});
