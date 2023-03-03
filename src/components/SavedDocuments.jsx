import React, { useState, useEffect } from "react";
import FetchDeleteData from "./api/FetchDeleteData";
import { Link } from "react-router-dom";
import "../styles/SavedDocuments.css";

const Item = ({ itemId, title, onDelete }) => (
  <div className="item-parent">
    <div>
      <Link to={`/users/items/${itemId}`} className="item-link">
        <h3>{title}</h3>
      </Link>
    </div>
    <span className="item-delete" onClick={onDelete}>
      &#x2716;
    </span>
  </div>
);

const ItemList = ({ items, onDeleteItem }) => (
  <div>
    {items.map((item, index) => (
      <Item
        key={index}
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

  const onDeleteItem = (itemId) => {
    FetchDeleteData(apiUrl, itemId, items, setItems);
  };

  useEffect(() => {
    fetch(apiUrl + `/users/items/`, {
      credentials: "include",
    })
      .then((response) => response.json())
      .then((items) => setItems(items))
      .catch((error) => console.error(error));
  }, [apiUrl]);

  return (
    <div className="parent-saved-docs">
      {items.length > 0 ? (
        <ItemList items={items} onDeleteItem={onDeleteItem} />
      ) : (
        <div>No Saved Documents</div>
      )}
    </div>
  );
}
