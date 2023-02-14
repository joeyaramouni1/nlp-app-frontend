import React from "react";
import { render, unmountComponentAtNode } from "react-dom";
import { act } from "react-dom/test-utils";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import FetchDescriptionData from "../../components/api/FetchDescriptionData";

const mockData = {
  title: "Test Item",
  description: "This is a test item",
};

const setFetchMock = (data) => {
  global.fetch = jest.fn().mockImplementation(() =>
    Promise.resolve({
      json: () => Promise.resolve(data),
    })
  );
};

describe("FetchDescriptionData", () => {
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

  it("renders item data when it is fetched", async () => {
    setFetchMock(mockData);
    await act(async () => {
      render(
        <MemoryRouter initialEntries={["/users/1/items/2"]}>
          <Routes>
            <Route
              path="/users/:userId/items/:itemId"
              element={<FetchDescriptionData />}
            />
          </Routes>
        </MemoryRouter>,
        container
      );
    });

    expect(container.textContent).toContain(mockData.title);
    expect(container.textContent).toContain(mockData.description);
  });
});
