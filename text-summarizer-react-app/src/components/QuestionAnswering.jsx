import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import TextInput from "./shared/TextInput";
import FetchAnswerData from "./api/FetchAnswerData";

function QuestionAnswering() {
  const [textInput, setTextInput] = useState("");
  const [questionInput, setQuestionInput] = useState("");
  const [htmlOutput, setHtmlOutput] = useState(null);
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
    <div className="form-group">
      <TextInput
        id="textInput"
        label="Enter Paragraph"
        value={textInput}
        rows={10}
        onChange={handleChange}
      />
      <TextInput
        id="questionInput"
        label="Enter Question"
        value={questionInput}
        rows={5}
        onChange={handleChange}
      />
      <br />
      <FetchAnswerData
        textInput={textInput}
        questionInput={questionInput}
        error={error}
        onResult={(html, error) => {
          setHtmlOutput(html);
          setError(error);
        }}
      />
      <br />
      {htmlOutput ? (
        <div>
          <div
            dangerouslySetInnerHTML={{ __html: htmlOutput }}
            data-testid="Answer"
          />
        </div>
      ) : null}
    </div>
  );
}

export default QuestionAnswering;
