import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../shared/ErrorMessage";
import Button from "../shared/Button";

function FetchSaveData({ textInput, error, onResult }) {
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Handle button click and send request to the server
  function handleClick() {
    onResult("", "");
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
            onResult(data.summary, "");
          });
        } else if (res.status === 401) {
          navigate("/login");
        } else if (res.status === 400) {
          return res.json().then((data) => {
            setIsLoading(false);
            onResult("", data.detail);
          });
        } else {
          throw new Error("An unknown error occurred");
        }
      })
      .catch((error) => {
        setIsLoading(false);
        onResult("", error.message);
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
