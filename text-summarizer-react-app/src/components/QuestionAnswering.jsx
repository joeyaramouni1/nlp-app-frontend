import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import { Spinner } from "react-bootstrap";

function QuestionAnswering() {
  const [textInput, setTextInput] = useState("");
  const [questionInput, setQuestionInput] = useState("");
  const [textOutput, setTextOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(event) {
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

  function handleClick() {
    setIsLoading(true);
    fetch("/answer", {
      method: "POST",
      body: JSON.stringify({
        text_input: textInput,
        question_input: questionInput,
      }),
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        setTextOutput(data.answer[0]);
        console.log(data);
        setIsLoading(false);
      });
  }

  return (
    <div className="form-group">
      <label className="large-text" htmlFor="textInput">
        Enter Paragraph
      </label>
      <textarea
        className="form-control"
        id="textInput"
        rows="5"
        value={textInput}
        onChange={handleChange}
      />
      <label className="large-text" htmlFor="questionInput">
        Enter Question
      </label>
      <textarea
        className="form-control"
        id="questionInput"
        rows="5"
        value={questionInput}
        onChange={handleChange}
      />
      <br />
      <button onClick={handleClick}>Answer</button>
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

export default QuestionAnswering;
