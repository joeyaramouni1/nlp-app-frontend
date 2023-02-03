import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../shared/Button";
import jwtDecode from "jwt-decode";

function FetchSaveData({ textInput }) {
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");
  const userId = jwtDecode(token).sub;
  const navigate = useNavigate();
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");

  // Handle button click and send request to the server
  function handleClick() {
    if (!title) {
      setError("Please enter a title");
      return;
    }

    setIsLoading(true);
    fetch(`http://0.0.0.0:8000/users/${userId}/items/`, {
      method: "POST",
      body: JSON.stringify({
        title: title,
        description: textInput,
      }),
      headers: {
        "Content-Type": "application/json",
        authorization: `${token}`,
      },
    })
      .then((res) => {
        console.log("we are here!!");
        if (res.status === 200) {
          setIsLoading(false);
          setConfirmation("Item has been successfully added!");
        } else if (res.status === 401) {
          navigate("/login");
        } else if (res.status === 400) {
          return res.json().then((data) => {
            setConfirmation(data.detail);
            setIsLoading(false);
          });
        } else {
          throw new Error("An unknown error occurred");
        }
      })
      .catch((error) => {
        setIsLoading(false);
        setError(error.message);
      });
  }

  console.log("message", confirmation);
  console.log("error", error);

  return (
    <>
      <div className="title-save">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="button-save">
        <Button onClick={handleClick} children="Save" isLoading={isLoading} />
      </div>
      {error ? (
        <div className="error-save">{error}</div>
      ) : (
        <div className="message-save">{confirmation}</div>
      )}
    </>
  );
}

export default FetchSaveData;
