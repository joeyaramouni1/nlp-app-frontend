import React, { useState } from "react";
import FetchAnswerData from "../api/FetchAnswerData";
import TextInput from "../shared/TextInput";
import TextOutput from "../shared/TextOutput";
import "../../styles/video/VideoQA.css";

function VideoQA({ textOutput }) {
  // answer
  const [questionInput, setQuestionInput] = useState("");
  const [answerOutput, setAnswerOutput] = useState("");
  const [answerError, setAnswerError] = useState("");

  function handleTextChange(event) {
    setQuestionInput(event.target.value);
    setAnswerError("");
  }

  return (
    <div>
      {textOutput && (
        <>
          <div className="question-qa-vu">
            <TextInput
              id="questionInput"
              label="Enter Question"
              value={questionInput}
              rows={5}
              onChange={handleTextChange}
              testid="question"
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
            <TextOutput
              id="answer"
              testid="answer"
              label="Answer Output"
              value={answerOutput}
              rows={7}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default VideoQA;
