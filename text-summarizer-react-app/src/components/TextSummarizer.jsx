import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import { Spinner } from "react-bootstrap";

function TextSummarizer() {
  const [textInput, setTextInput] = useState("");
  const [textOutput, setTextOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(event) {
    setTextInput(event.target.value);
  }

  function handleClick() {
    setIsLoading(true);
    fetch("/summarize", {
      method: "POST",
      body: JSON.stringify({ input: textInput }),
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        setTextOutput(data.members[0]);
        console.log(data);
        setIsLoading(false);
      });
  }

  return (
    <div className="form-group">
      <label className="large-text" htmlFor="textInput">
        Enter Paragraph
      </label>
      <br />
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
      <textarea
        className="form-control"
        id="textOutput"
        rows="5"
        value={textOutput}
        onChange={handleChange}
      />
    </div>
  );
}

export default TextSummarizer;
