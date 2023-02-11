import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../shared/ErrorMessage";
import Button from "../shared/Button";

function FetchSummaryData({ textInput, error, onResult }) {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Handle button click and send request to the server
  function handleClick() {
    onResult("", "");
    setIsLoading(true);
    fetch(apiUrl + "/summarize", {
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
      <div className="button-summarizer">
        <Button
          onClick={handleClick}
          children="Summarize"
          isLoading={isLoading}
        />
      </div>
      <div className="error-summarizer">
        <ErrorMessage error={error} />
      </div>
    </>
  );
}

export default FetchSummaryData;
