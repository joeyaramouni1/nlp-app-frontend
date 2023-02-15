import React, { useState, useEffect } from "react";
import jwtDecode from "jwt-decode";
import FetchDeleteData from "./api/FetchDeleteData";
import { Link } from "react-router-dom";
import "../styles/SavedDocuments.css";

const Item = ({ userId, itemId, title, onDelete }) => (
  <div className="item-parent">
    <div>
      <Link to={`/users/${userId}/items/${itemId}`} className="item-link">
        <h3>{title}</h3>
      </Link>
    </div>
    <span className="item-delete" onClick={onDelete}>
      &#x2716;
    </span>
  </div>
);

const ItemList = ({ userId, items, onDeleteItem }) => (
  <div>
    {items.map((item, index) => (
      <Item
        key={index}
        userId={userId}
        itemId={item.id}
        title={item.title}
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
    FetchDeleteData(apiUrl, userId, itemId, token, items, setItems);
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

  return (
    <div className="parent-saved-docs">
      {items.length > 0 ? (
        <ItemList userId={userId} items={items} onDeleteItem={onDeleteItem} />
      ) : (
        <div>No Saved Documents</div>
      )}
    </div>
  );
}
