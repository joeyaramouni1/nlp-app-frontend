import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../shared/ErrorMessage";
import SpinnerComponent from "../shared/SpinnerComponent";
import Button from "../shared/Button";

function FetchAnswerData({ textInput, questionInput, error, onResult }) {
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Handle button click and send request to the server
  function handleClick() {
    setIsLoading(true);
    onResult("", "");
    fetch("http://0.0.0.0:8000/answer", {
      method: "POST",
      body: JSON.stringify({
        text_input: textInput,
        question_input: questionInput,
      }),
      headers: {
        "Content-Type": "application/json",
        authorization: `${token}`,
      },
    })
      .then((res) => {
        if (res.status === 200) {
          return res.json().then((data) => {
            setIsLoading(false);
            onResult(data.answer, "");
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
      <ErrorMessage error={error} />
      <Button onClick={handleClick} children="Answer" />
      <SpinnerComponent isLoading={isLoading} testid="spinner" />
    </>
  );
}

export default FetchAnswerData;
