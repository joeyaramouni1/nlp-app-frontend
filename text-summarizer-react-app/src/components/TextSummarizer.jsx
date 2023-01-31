import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import TextInput from "./shared/TextInput";
import TextOutput from "./shared/TextOutput";
import FetchSummaryData from "./api/FetchSummaryData";

function TextSummarizer() {
  // Declare state variables
  const [textInput, setTextInput] = useState("");
  const [textOutput, setTextOutput] = useState("");
  const [error, setError] = useState("");

  function handleChange(event) {
    setTextInput(event.target.value);
    setError("");
  }

  return (
    <div>
      <TextInput
        id="textInput"
        label="Enter Paragraph"
        value={textInput}
        rows={10}
        onChange={handleChange}
      />
      <FetchSummaryData
        textInput={textInput}
        error={error}
        onResult={(summary, error) => {
          setTextOutput(summary);
          setError(error);
        }}
      />
      <TextOutput id="textOutput" label="Summary" value={textOutput} rows={5} />
    </div>
  );
}

export default TextSummarizer;
