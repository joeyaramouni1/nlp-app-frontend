import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../shared/Button";
import jwtDecode from "jwt-decode";

function FetchSaveData({ textInput }) {
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");
  let userId;
  try {
    userId = jwtDecode(token).sub;
  } catch (error) {
    console.log(error);
  }
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [error, setError] = useState(false);

  // Handle button click and send request to the server
  function handleClick() {
    if (!userId) {
      return;
    } else if (!title) {
      setError(true);
      setMessage("Please enter a title");
      setShowMessage(true);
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
        if (res.status === 200) {
          setIsLoading(false);
          setMessage("Item has been successfully added");
          setError(false);
          setShowMessage(true);
        } else if (res.status === 401) {
          navigate("/login");
        } else if (res.status === 400) {
          return res.json().then((data) => {
            setMessage(data.detail);
            setIsLoading(false);
            setError(true);
            setShowMessage(true);
          });
        } else {
          throw new Error("An unknown error occurred");
        }
      })
      .catch((error) => {
        setIsLoading(false);
        setMessage(error.message);
        setError(true);
        setShowMessage(true);
      });
  }

  return (
    <div>
      <div className="title-save">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter title"
        />
      </div>
      <div className="button-save">
        <Button onClick={handleClick} children="Save" isLoading={isLoading} />
      </div>
      {showMessage && (
        <div className={error ? "error-save" : "confirmation-save"}>
          {message}
        </div>
      )}
    </div>
  );
}

export default FetchSaveData;
