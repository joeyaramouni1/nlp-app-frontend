import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import VideoConverter from "./video/VideoConverter";
import FetchSaveData from "./api/FetchSaveData";
import TextOutput from "./shared/TextOutput";
import "../styles/VideoAnalysis.css";
import FetchSummaryData from "./api/FetchSummaryData";
import FetchAnswerData from "./api/FetchAnswerData";
import VideoDescription from "./VideoDescription";

function VideoAnalysiser() {
  const [textOutput, setTextOutput] = useState("");
  const [resultOutput, setResultOutput] = useState("");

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
      setResultOutput(data);
    }
  };

  return (
    <div className="parent-vu">
      <VideoConverter
        onResult={(conversion, error) => {
          setTextOutput(conversion);
          handleResult(null, error);
        }}
      />
      <div className="fetch-summarizer-vu">
        {textOutput && (
          <FetchSummaryData textInput={textOutput} onResult={handleResult} />
        )}
      </div>
      <div className="fetch-qa-vu">
        {textOutput && (
          <FetchAnswerData textInput={textOutput} onResult={handleResult} />
        )}
      </div>

      <div className="output-vu">
        {resultOutput && (
          <TextOutput
            id="resultyOutput"
            value={resultOutput}
            rows={15}
            testid="output-vu"
          />
        )}
      </div>
      <div className="save-vu">
        {resultOutput && (
          <FetchSaveData id="saveOutput" textInput={resultOutput} />
        )}
      </div>
      <div
        className={`description-vu ${resultOutput ? "shift-2-vu" : ""} ${
          textOutput ? "shift-1-vu" : ""
        }`}
      >
        <VideoDescription />
      </div>
      <ToastContainer position="top-right" />
    </div>
  );
}

export default VideoAnalysiser;
