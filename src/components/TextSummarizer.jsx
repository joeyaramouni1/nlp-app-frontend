import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";

function TextSummarizer() {
  const [textInput, setTextInput] = useState("");
  const [textOutput, setTextOutput] = useState("");

  function handleChange(event) {
    setTextInput(event.target.value);
  }

  return (
    <div className="form-group">
      <label htmlFor="textInput">Enter Paragraph</label>
      <textarea
        className="form-control"
        id="textInput"
        rows="5"
        value={textInput}
        onChange={handleChange}
      />
      <button onClick={() => setTextOutput(textInput)}>Summarize</button>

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
