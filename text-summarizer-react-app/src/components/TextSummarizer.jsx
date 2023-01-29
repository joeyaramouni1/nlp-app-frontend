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
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Handle changes in the text input
  function handleChange(event) {
    setTextInput(event.target.value);
    setError("");
  }

  // Handle button click and send request to the server
  function handleClick() {
    setError("");
    setTextOutput("");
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
            setTextOutput(data.summary);
            setError("");
            setIsLoading(false);
          });
        } else if (res.status === 401) {
          navigate("/login");
        } else if (res.status === 400) {
          return res.json().then((data) => {
            setError(data.detail);
            setIsLoading(false);
          });
        } else {
          throw new Error("An unknown error occurred");
        }
      })
      .catch((error) => {
        setError(error.message);
        setIsLoading(false);
      });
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
      {error && <p className="error"> {error}</p>}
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
