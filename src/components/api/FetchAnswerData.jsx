import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../shared/ErrorMessage";
import Button from "../shared/Button";
import ReactGA from "react-ga4";

function FetchAnswerData({ textInput, questionInput, error, onResult }) {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  // Handle button click and send request to the server
  function handleClick() {
    ReactGA.event({
      category: "User",
      action: "Clicked answer button",
      label: "Button Label",
    });
    setIsLoading(true);
    onResult("", "");
    fetch(apiUrl + "/answer", {
      method: "POST",
      body: JSON.stringify({
        text_input: textInput,
        question_input: questionInput,
      }),
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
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
      <div className="button-qa">
        <Button onClick={handleClick} children="Answer" isLoading={isLoading} />
      </div>
      <div className="error-qa">
        <ErrorMessage error={error} />
      </div>
    </>
  );
}

export default FetchAnswerData;
