import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import { Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function TextInput({ handleChange, textInput }) {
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
    </div>
  );
}

function TextOutput({ textOutput }) {
  return (
    <div className="form-group">
      <label className="large-text" htmlFor="textOutput">
        Summary
      </label>
      <textarea
        className="form-control"
        id="textOutput"
        rows="5"
        value={textOutput}
        readOnly
      />
    </div>
  );
}

function SummarizeButton({ handleClick }) {
  return (
    <div className="form-group">
      <button onClick={handleClick}>Summarize</button>
    </div>
  );
}

function SpinnerComponent({ isLoading }) {
  return isLoading ? <Spinner animation="border" variant="primary" /> : null;
}

function ErrorMessage({ error }) {
  return error ? <p className="error">{error}</p> : null;
}

function FetchData({ textInput, onResult }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Handle button click and send request to the server
  function handleClick() {
    setError("");
    setIsLoading(true);
    fetch("http://0.0.0.0:8000/summarize", {
      method: "POST",
      body: JSON.stringify({ input: textInput }),
      headers: {
        "Content-Type": "application/json",
        authorization: `${token}`,
      },
    })
      .then((res) => {
        if (res.status === 200) {
          return res.json().then((data) => {
            setError("");
            setIsLoading(false);
            onResult(data.summary, "");
          });
        } else if (res.status === 401) {
          navigate("/login");
        } else if (res.status === 400) {
          return res.json().then((data) => {
            setError(data.detail);
            setIsLoading(false);
            onResult("", data.detail);
          });
        } else {
          throw new Error("An unknown error occurred");
        }
      })
      .catch((error) => {
        setError(error.message);
        setIsLoading(false);
        onResult("", error.message);
      });
  }

  return (
    <>
      <ErrorMessage error={error} />
      <SummarizeButton handleClick={handleClick} />
      <SpinnerComponent isLoading={isLoading} />
    </>
  );
}

function TextSummarizer() {
  // Declare state variables
  const [textInput, setTextInput] = useState("");
  const [textOutput, setTextOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");
  const [error, setError] = useState("");

  function handleChange(event) {
    setTextInput(event.target.value);
    setError("");
  }

  return (
    <div>
      <TextInput handleChange={handleChange} value={textInput} />
      <FetchData
        textInput={textInput}
        onResult={(summary, error) => {
          setTextOutput(summary);
          setError(error);
          setIsLoading(false);
        }}
      />
      <TextOutput textOutput={textOutput} />
    </div>
  );
}

export default TextSummarizer;
