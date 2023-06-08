import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../shared/Button";
import Swal from "sweetalert2";
import ReactGA from "react-ga4";

function FetchSummaryData({ textInput, onResult }) {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [isLoading, setIsLoading] = useState(false);
  const contextMaxChar = 1_000_000;
  const minSentences = 1;
  const maxSentences = 20;
  const defaultSentences = 5;
  const navigate = useNavigate();

  // Handle button click and send request to the server
  async function handleClick() {
    ReactGA.event({
      category: "User",
      action: "Clicked summarize button",
      label: "Button Label",
    });

    if (!textInput) {
      onResult("", "You must enter a paragraph");
      return;
    } else if (textInput.length > contextMaxChar) {
      onResult("", `Context must be less than ${contextMaxChar} characters`);
      return;
    }

    onResult("", "");
    const { value: enteredSentences } = await Swal.fire({
      title: "Enter the number of sentences you want in the summary",
      input: "text",
      inputValue: defaultSentences,
      showCancelButton: true,
      inputValidator: (value) => {
        if (!(value >= minSentences && value <= maxSentences)) {
          return `You need to enter a number between ${minSentences} and ${maxSentences}!`;
        }
      },
    });
    if (enteredSentences) {
      setIsLoading(true);
      fetch(apiUrl + "/summarize", {
        method: "POST",
        body: JSON.stringify({ input: textInput, sentences: enteredSentences }),
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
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
  }

  return (
    <div className="button-summarizer">
      <Button
        onClick={handleClick}
        children="Summarize"
        isLoading={isLoading}
      />
    </div>
  );
}

export default FetchSummaryData;
