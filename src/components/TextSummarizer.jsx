import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import TextInput from "./shared/TextInput";
import TextOutput from "./shared/TextOutput";
import FetchSummaryData from "./api/FetchSummaryData";
import FetchAnswerData from "./api/FetchAnswerData";
import "../styles/TextSummarizer.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function TextSummarizer() {
  const [textInput, setTextInput] = useState("");
  const [textOutput, setTextOutput] = useState("");
  const [error, setError] = useState("");

  const handleResult = (data, error) => {
    if (error) {
      toast.error(error, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } else {
      setTextOutput(data);
    }
  };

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
          onResult={handleResult}
        />
      </div>
      <div className="fetch-answer">
        <FetchAnswerData textInput={textInput} onResult={handleResult} />
      </div>
      {textOutput && (
        <div className="output-text">
          <TextOutput id="textOutput" value={textOutput} rows={20} />
        </div>
      )}
      <ToastContainer position="top-right" />
    </div>
  );
}

export default TextSummarizer;
