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

export default function Documents() {
  const [items, setItems] = useState([]);
  const token = localStorage.getItem("token");
  let userId;

  try {
    userId = jwtDecode(token).sub;
  } catch (error) {
    console.error(error);
  }

  useEffect(() => {
    if (!userId) {
      return;
    }
    fetch(`/users/${userId}/items/`, {
      headers: {
        Authorization: token,
      },
    })
      .then((response) => response.json())
      .then((items) => setItems(items))
      .catch((error) => console.error(error));
  }, [token, userId]);

  return items.length > 0 ? (
    <ItemList items={items} />
  ) : (
    <div>{console.log("no item found")}No saved documents</div>
  );
}
