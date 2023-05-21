import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import TextInput from "./shared/TextInput";
import FetchAnswerData from "./api/FetchAnswerData";
import "../styles/QuestionAnswering.css";
import TextOutput from "./shared/TextOutput";

function QuestionAnswering() {
  const [textInput, setTextInput] = useState("");
  const [questionInput, setQuestionInput] = useState("");
  const [output, setOutput] = useState(null);
  const [error, setError] = useState("");

  function handleChange(event) {
    setError("");
    switch (event.target.id) {
      case "textInput":
        setTextInput(event.target.value);
        break;
      case "questionInput":
        setQuestionInput(event.target.value);
        break;
      default:
        break;
    }
  }

  return (
    <div className="parent-qa">
      <div className="context-qa">
        <TextInput
          id="textInput"
          label="Enter Paragraph"
          value={textInput}
          rows={15}
          onChange={handleChange}
        />
      </div>
      <div className="question-qa">
        <TextInput
          id="questionInput"
          label="Enter Question"
          value={questionInput}
          rows={5}
          onChange={handleChange}
        />
      </div>
      <div className="fetch-qa">
        <FetchAnswerData
          textInput={textInput}
          questionInput={questionInput}
          error={error}
          onResult={(output, error) => {
            setOutput(output);
            setError(error);
          }}
        />
      </div>
      <div className="output-qa">
        <TextOutput
          id="answer"
          testid="answer"
          label="Output"
          value={output}
          rows={7}
        />
      </div>
    </div>
  );
}

export default QuestionAnswering;
