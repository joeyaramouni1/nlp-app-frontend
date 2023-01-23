import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import { Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function TextSummarizer() {
  // Declare state variables
  const [textInput, setTextInput] = useState("");
  const [textOutput, setTextOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");
  console.log("text summarizer token: ", token);

  const navigate = useNavigate();

  // Handle changes in the text input
  function handleChange(event) {
    setTextInput(event.target.value);
  }

  // Handle button click and send request to the server
  function handleClick() {
    setIsLoading(true);
    fetch("/summarize", {
      method: "POST",
      body: JSON.stringify({ input: textInput }),
      headers: {
        "Content-Type": "application/json",
        Authorization: `${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setTextOutput(data.summary);
        setIsLoading(false);
      })
      .catch((error) => console.log(error)); // catch any errors
  }

  return (
    <div className="form-group">
      <label className="large-text" htmlFor="textInput">
        Enter Paragraph
      </label>
      <textarea
        className="form-control"
        id="textInput"
        rows="5"
        value={textInput}
        onChange={handleChange}
      />
      <br />
      <button onClick={handleClick}>Summarize</button>
      {isLoading && <Spinner animation="border" variant="primary" />}
      <br />
      <br />
      <label className="large-text" htmlFor="textOutput">
        Summary
      </label>
      <textarea
        className="form-control"
        id="textOutput"
        rows="5"
        value={textOutput}
        readOnly
      />
    </div>
  );
}

export default TextSummarizer;
