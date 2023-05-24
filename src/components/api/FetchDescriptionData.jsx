import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ReactGA from "react-ga4";

const FetchDescriptionData = () => {
  ReactGA.event({
    category: "User",
    action: "Clicked description button",
    label: "Button Label",
  });

  const apiUrl = process.env.REACT_APP_API_URL;
  const [item, setItem] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    fetch(apiUrl + `/users/items/${itemId}`, {
      credentials: "include",
    })
      .then((response) => response.json())
      .then((data) => setItem(data))
      .catch((error) => console.error(error));
  }, [itemId, apiUrl]);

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

export default FetchDescriptionData;
