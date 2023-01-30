import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import { Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { fetchTextSummary } from "../utility/api";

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
    fetchTextSummary(
      textInput,
      setTextOutput,
      setError,
      setIsLoading,
      token,
      navigate
    );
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
