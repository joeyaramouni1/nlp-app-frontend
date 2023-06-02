import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import TextInput from "../shared/TextInput";
import TextOutput from "../shared/TextOutput";
import FetchSummaryData from "../api/FetchSummaryData";
import FetchAnswerData from "../api/FetchAnswerData";
import "../../styles/shared/SaveButton.css";
import "../../styles/text/TextAnalysis.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FetchSaveData from "../api/FetchSaveData";
import TextDescription from "./TextDescription";

function TextAnalysis() {
  const [textInput, setTextInput] = useState("");
  const [textOutput, setTextOutput] = useState("");

  const showError = (message) => {
    toast.error(message, {
      position: "top-right",
      autoClose: 25000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const handleResult = (data, error) => {
    if (error) {
      showError(error);
    } else {
      setTextOutput(data);
    }
  };

  function handleChange(event) {
    setTextInput(event.target.value);
  }

  return (
    <>
      <div className="parent-text">
        <div className="input-text">
          <TextInput
            id="textInput"
            label="Enter Text or Website Link"
            value={textInput}
            rows={15}
            onChange={handleChange}
          />
        </div>
        <div className="fetch-summarizer-text">
          <FetchSummaryData textInput={textInput} onResult={handleResult} />
        </div>
        <div className="fetch-answer-text">
          <FetchAnswerData textInput={textInput} onResult={handleResult} />
        </div>
        {textOutput && (
          <div className="output-text">
            <TextOutput id="textOutput" value={textOutput} rows={15} />
          </div>
        )}
        {textOutput && (
          <div className="save-text">
            <FetchSaveData id="saveOutput" textInput={textOutput} />
          </div>
        )}
        <ToastContainer position="top-right" />
      </div>
      <div
        className={textOutput ? "description-output" : "description-no-output"}
      >
        <TextDescription />
      </div>
    </>
  );
}

export default TextAnalysis;
