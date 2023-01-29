import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import { Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function QuestionAnswering() {
  const [textInput, setTextInput] = useState("");
  const [questionInput, setQuestionInput] = useState("");
  const [textOutput, setTextOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");
  const [error, setError] = useState("");
  const navigate = useNavigate();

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

  function handleClick() {
    setIsLoading(true);
    setError("");
    setTextOutput("");
    fetch("http://0.0.0.0:8000/answer", {
      method: "POST",
      body: JSON.stringify({
        text_input: textInput,
        question_input: questionInput,
      }),
      headers: {
        "Content-Type": "application/json",
        authorization: `${token}`,
      },
    })
      .then((res) => {
        if (res.status === 200) {
          return res.json().then((res) => {
            setTextOutput(res.answer);
            setIsLoading(false);
          });
        } else if (res.status === 401) {
          navigate("/login");
        } else if (res.status === 400) {
          return res.json().then((res) => {
            setError(res.detail);
            setIsLoading(false);
          });
        } else {
          throw new Error("An unknown error occurred");
        }
      })
      .catch((error) => {
        setError(error.message);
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
      {error && <p className="error"> {error}</p>}
      <button onClick={handleClick}>Answer</button>
      {isLoading && (
        <Spinner data-testid="spinner" animation="border" variant="primary" />
      )}
      <br />
      <br />
      <textarea
        data-testid="Answer"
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
