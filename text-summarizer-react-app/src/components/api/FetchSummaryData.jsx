import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../shared/ErrorMessage";
import SpinnerComponent from "../shared/SpinnerComponent";
import Button from "../shared/Button";

function FetchSummaryData({ textInput, onResult }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Handle button click and send request to the server
  function handleClick() {
    setError("");
    setIsLoading(true);
    fetch("http://0.0.0.0:8000/summarize", {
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
            setError("");
            setIsLoading(false);
            onResult(data.summary, "");
          });
        } else if (res.status === 401) {
          navigate("/login");
        } else if (res.status === 400) {
          return res.json().then((data) => {
            setError(data.detail);
            setIsLoading(false);
            onResult("", data.detail);
          });
        } else {
          throw new Error("An unknown error occurred");
        }
      })
      .catch((error) => {
        setError(error.message);
        setIsLoading(false);
        onResult("", error.message);
      });
  }

  return (
    <>
      <ErrorMessage error={error} />
      <Button onClick={handleClick} children="Summarize" />
      <SpinnerComponent isLoading={isLoading} />
    </>
  );
}

export default FetchSummaryData;
