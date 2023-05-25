import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import TextInput from "./shared/TextInput";
import TextOutput from "./shared/TextOutput";
import FetchSummaryData from "./api/FetchSummaryData";
import FetchAnswerData from "./api/FetchAnswerData";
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
    <div className="parent-text">
      <div className="input-text">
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
      <div className="fetch-answer">
        <FetchAnswerData
          textInput={textInput}
          onResult={(answer, error) => {
            setTextOutput(answer);
            setError(error);
          }}
        />
      </div>
      {textOutput && (
        <div className="output-text">
          <TextOutput id="textOutput" value={textOutput} rows={20} />
        </div>
      )}
    </div>
  );
}

export default TextSummarizer;
