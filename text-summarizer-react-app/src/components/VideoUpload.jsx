import React, { useState } from "react";
import TextOutput from "./shared/TextOutput";
import FetchConvertData from "./api/FetchConvertData";
import FetchSummaryData from "./api/FetchSummaryData";
import FetchAnswerData from "./api/FetchAnswerData";
import TextInput from "./shared/TextInput";
import HtmlOutput from "./shared/HtmlOutput";
import "../styles/VideoUpload.css";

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
    <div className="parent-vu">
      <div className="upload-video-vu">
        <input data-testid="file" type="file" onChange={handleFileChange} />
      </div>
      <div className="fetch-conversion-vu">
        <FetchConvertData
          file={file}
          error={error}
          onResult={(conversion, error) => {
            setTextOutput(conversion);
            setError(error);
          }}
        />
      </div>
      <div className="output-video-vu">
        <TextOutput
          id="textOutput"
          label="Text Output"
          value={textOutput}
          rows={15}
          testid="convert-output"
        />
      </div>

      {textOutput && (
        <>
          <div className="fetch-summarizer-vu">
            <FetchSummaryData
              textInput={textOutput}
              error={summaryError}
              onResult={(summaryOutput, summaryError) => {
                setSummaryOutput(summaryOutput);
                setSummaryError(summaryError);
              }}
            />
          </div>
          <div className="summarizer-output-vu">
            <TextOutput
              id="summaryOutput"
              value={summaryOutput}
              rows={10}
              testid="summary-output"
              label="Summary"
            />
          </div>
          <div className="question-qa-vu">
            <TextInput
              id="questionInput"
              label="Enter Question"
              value={questionInput}
              rows={5}
              onChange={handleTextChange}
            />
          </div>
          <div className="fetch-qa-vu">
            <FetchAnswerData
              textInput={textOutput}
              questionInput={questionInput}
              error={answerError}
              onResult={(answerOutput, answerError) => {
                setAnswerOutput(answerOutput);
                setAnswerError(answerError);
              }}
            />
          </div>
          <div className="output-qa-vu">
            <HtmlOutput html={answerOutput} testid="answer" />
          </div>
        </>
      )}
    </div>
  );
}

export default VideoUploader;
