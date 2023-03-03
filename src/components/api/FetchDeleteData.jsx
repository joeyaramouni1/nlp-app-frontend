const FetchDeleteData = async (apiUrl, itemId, items, setItems) => {
  try {
    const response = await fetch(`${apiUrl}/users/items/${itemId}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (response.status === 200) {
      setItems(items.filter((item) => item.id !== itemId));
    }
  } catch (error) {
    console.log(error);
  }
};

export default FetchDeleteData;
