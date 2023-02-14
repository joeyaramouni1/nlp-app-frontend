import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const FetchDataDescription = () => {
  const token = localStorage.getItem("token");
  const apiUrl = process.env.REACT_APP_API_URL;
  const [item, setItem] = useState(null);
  const { userId, itemId } = useParams();

  console.log("params", userId, itemId);
  useEffect(() => {
    fetch(apiUrl + `/users/${userId}/items/${itemId}`, {
      headers: {
        Authorization: token,
      },
    })
      .then((response) => response.json())
      .then((data) => setItem(data))
      .catch((error) => console.error(error));
  }, [token, userId, itemId, apiUrl]);

  if (!item) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </div>
  );
};

export default FetchDataDescription;
