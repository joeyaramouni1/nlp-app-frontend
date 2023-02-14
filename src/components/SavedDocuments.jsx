import React, { useState, useEffect } from "react";
import jwtDecode from "jwt-decode";

const Item = ({ title, description, onDelete }) => (
  <div>
    <h3>{title}</h3>
    <p>{description}</p>
    <button onClick={onDelete}>Delete</button>
  </div>
);

const ItemList = ({ items, onDeleteItem }) => (
  <div>
    {items.map((item, index) => (
      <Item
        key={index}
        title={item.title}
        description={item.description}
        onDelete={() => onDeleteItem(item.id)}
      />
    ))}
  </div>
);

export default function SavedDocuments() {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [items, setItems] = useState([]);
  const token = localStorage.getItem("token");
  let userId;

  try {
    userId = jwtDecode(token).sub;
  } catch (error) {
    console.error(error);
  }

  const onDeleteItem = (itemId) => {
    fetch(apiUrl + `/users/${userId}/items/${itemId}`, {
      method: "DELETE",
      headers: {
        Authorization: token,
      },
    })
      .then((response) => {
        if (response.status === 200) {
          setItems(items.filter((item) => item.id !== itemId));
        }
      })
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    if (!userId) {
      return;
    }
    fetch(apiUrl + `/users/${userId}/items/`, {
      headers: {
        Authorization: token,
      },
    })
      .then((response) => response.json())
      .then((items) => setItems(items))
      .catch((error) => console.error(error));
  }, [token, userId, apiUrl]);

  return items.length > 0 ? (
    <ItemList items={items} onDeleteItem={onDeleteItem} />
  ) : (
    <div>No Saved Documents</div>
  );
}
