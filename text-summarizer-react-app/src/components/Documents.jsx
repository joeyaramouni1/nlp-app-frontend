import React, { useState, useEffect } from "react";
import jwtDecode from "jwt-decode";

const Item = ({ title, description }) => (
  <div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

const ItemList = ({ items }) => (
  <div>
    {items.map((item, index) => (
      <Item key={index} title={item.title} description={item.description} />
    ))}
  </div>
);

export default function ItemContainer() {
  const [items, setItems] = useState([]);
  const token = localStorage.getItem("token");
  const userId = jwtDecode(token).sub;

  useEffect(() => {
    fetch(`http://0.0.0.0:8000/users/${userId}/items/`, {
      headers: {
        Authorization: token,
      },
    })
      .then((response) => response.json())
      .then((items) => setItems(items))
      .catch((error) => console.error(error));
  }, [token, userId]);

  return <ItemList items={items} />;
}
