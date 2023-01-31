import React, { useState } from "react";
import TextOutput from "./shared/TextOutput";
import FetchConvertData from "./api/FetchConvertData";
import FetchSummaryData from "./api/FetchSummaryData";
import FetchAnswerData from "./api/FetchAnswerData";
import TextInput from "./shared/TextInput";

function VideoUploader() {
  // convert
  const [file, setFile] = useState(null);
  const [textOutput, setTextOutput] = useState("");
  const [error, setError] = useState("");

  // summarize
  const [summaryOutput, setSummaryOutput] = useState("");
  const [summaryError, setSummaryError] = useState("");

  // answer
  const [questionInput, setQuestionInput] = useState("");
  const [answerOutput, setAnswerOutput] = useState("");
  const [answerError, setAnswerError] = useState("");

  function handleFileChange(event) {
    setError("");
    setFile(event.target.files[0]);
  }

  function handleTextChange(event) {
    setQuestionInput(event.target.value);
    setAnswerError("");
  }

  return (
    <div className="form-group">
      <br />
      <br />
      <input data-testid="file" type="file" onChange={handleFileChange} />
      <br />
      <br />
      <FetchConvertData
        file={file}
        error={error}
        onResult={(conversion, error) => {
          setTextOutput(conversion);
          setError(error);
        }}
      />
      <br />
      <TextOutput
        id="textOutput"
        label="Text Output"
        value={textOutput}
        rows={15}
        testid="convert-output"
      />
      <br />
      {textOutput && (
        <>
          <FetchSummaryData
            textInput={textOutput}
            error={summaryError}
            onResult={(summaryOutput, summaryError) => {
              setSummaryOutput(summaryOutput);
              setSummaryError(summaryError);
            }}
          />
          <TextOutput
            id="summaryOutput"
            value={summaryOutput}
            rows={15}
            testid="summary-output"
          />
          <br />
          <TextInput
            id="questionInput"
            label="Enter Question"
            value={questionInput}
            rows={5}
            onChange={handleTextChange}
          />
          <br />
          <FetchAnswerData
            textInput={textOutput}
            questionInput={questionInput}
            error={answerError}
            onResult={(answerOutput, answerError) => {
              setAnswerOutput(answerOutput);
              setAnswerError(answerError);
            }}
          />
          <TextOutput
            id="answerOutput"
            value={answerOutput}
            rows={15}
            testid="answer-output"
          />
        </>
      )}
    </div>
  );
}

export default VideoUploader;
