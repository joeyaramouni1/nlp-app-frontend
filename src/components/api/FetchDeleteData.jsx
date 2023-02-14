const FetchDeleteData = async (
  apiUrl,
  userId,
  itemId,
  token,
  items,
  setItems
) => {
  try {
    const response = await fetch(`${apiUrl}/users/${userId}/items/${itemId}`, {
      method: "DELETE",
      headers: {
        Authorization: token,
      },
    });

    if (response.status === 200) {
      setItems(items.filter((item) => item.id !== itemId));
    }
  } catch (error) {
    console.error(error);
  }
};

export default FetchDeleteData;
