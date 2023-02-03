import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import TextInput from "./shared/TextInput";
import TextOutput from "./shared/TextOutput";
import FetchSummaryData from "./api/FetchSummaryData";
import "../styles/TextSummarizer.css";

function TextSummarizer() {
  // declare state variables
  const [textInput, setTextInput] = useState("");
  const [textOutput, setTextOutput] = useState("");
  const [error, setError] = useState("");

  function handleChange(event) {
    setTextInput(event.target.value);
    setError("");
  }

  return (
    <div className="parent-summarizer">
      <div className="input-summarizer">
        <TextInput
          id="textInput"
          label="Enter Paragraph"
          value={textInput}
          rows={20}
          onChange={handleChange}
        />
      </div>
      <div className="fetch-summarizer">
        <FetchSummaryData
          textInput={textInput}
          error={error}
          onResult={(summary, error) => {
            setTextOutput(summary);
            setError(error);
          }}
        />
      </div>
      <div className="output-summarizer">
        <TextOutput
          id="textOutput"
          label="Summary"
          value={textOutput}
          rows={20}
        />
      </div>
    </div>
  );
}

export default TextSummarizer;
