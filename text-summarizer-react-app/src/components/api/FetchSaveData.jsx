import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../shared/ErrorMessage";
import Button from "../shared/Button";

function FetchSaveData({ textInput }) {
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");

  // Handle button click and send request to the server
  function handleClick() {
    setIsLoading(true);
    fetch("http://0.0.0.0:8000/save", {
      method: "POST",
      body: JSON.stringify({ input: textInput }),
      headers: {
        "Content-Type": "application/json",
        authorization: `${token}`,
      },
    })
      .then((res) => {
        if (res.status === 200) {
          return res.json().then((data) => {
            setIsLoading(false);
          });
        } else if (res.status === 401) {
          navigate("/login");
        } else if (res.status === 400) {
          return res.json().then((data) => {
            setIsLoading(false);
          });
        } else {
          throw new Error("An unknown error occurred");
        }
      })
      .catch((error) => {
        setIsLoading(false);
      });
  }

  return (
    <>
      <div className="button-save">
        <Button onClick={handleClick} children="Save" isLoading={isLoading} />
      </div>
      <div className="error-save">
        <ErrorMessage error={error} />
      </div>
    </>
  );
}

export default FetchSaveData;
