import FetchDeleteData from "../../components/api/FetchDeleteData";

describe("FetchDeleteData", () => {
  const apiUrl = "http://example.com/api";
  const itemId = "456";
  let items, setItems;

  beforeEach(() => {
    items = [
      { id: "123", title: "Item 1" },
      { id: "456", title: "Item 2" },
    ];
    setItems = jest.fn();
  });

  it("deletes the item with the specified ID", async () => {
    const response = { status: 200 };
    jest
      .spyOn(global, "fetch")
      .mockImplementation(() => Promise.resolve(response));

    await FetchDeleteData(apiUrl, itemId, items, setItems);

    expect(global.fetch).toHaveBeenCalledWith(
      `${apiUrl}/users/items/${itemId}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );

    expect(setItems).toHaveBeenCalledWith([{ id: "123", title: "Item 1" }]);
  });

  it("does not delete the item when the response status is not 200", async () => {
    const response = { status: 404 };
    jest
      .spyOn(global, "fetch")
      .mockImplementation(() => Promise.resolve(response));

    await FetchDeleteData(apiUrl, itemId, items, setItems);

    expect(global.fetch).toHaveBeenCalledWith(
      `${apiUrl}/users/items/${itemId}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );

    expect(setItems).not.toHaveBeenCalled();
  });

  it("handles errors", async () => {
    const error = new Error("Something went wrong");
    jest.spyOn(global, "fetch").mockImplementation(() => Promise.reject(error));

    await FetchDeleteData(apiUrl, itemId, items, setItems);

    expect(global.fetch).toHaveBeenCalledWith(
      `${apiUrl}/users/items/${itemId}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );

    expect(setItems).not.toHaveBeenCalled();
  });
});
