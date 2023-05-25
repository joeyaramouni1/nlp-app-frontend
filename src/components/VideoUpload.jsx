import React, { useState } from "react";
import VideoConverter from "./video/VideoConverter";
import VideoSaver from "./video/VideoSaver";
import TextOutput from "./shared/TextOutput";
import "../styles/VideoUpload.css";
import FetchSummaryData from "./api/FetchSummaryData";
import FetchAnswerData from "./api/FetchAnswerData";

function VideoUploader() {
  // convert
  const [textOutput, setTextOutput] = useState("");
  const [resultOutput, setResultOutput] = useState("");
  const [error, setError] = useState("");

  return (
    <div className="parent-vu">
      <VideoConverter
        onResult={(conversion, error) => {
          setTextOutput(conversion);
          setError(error);
        }}
      />
      <div className="fetch-summarizer-vu">
        {textOutput && (
          <FetchSummaryData
            textInput={textOutput}
            onResult={(summary, error) => {
              setResultOutput(summary);
              setError(error);
            }}
          />
        )}
      </div>
      <div className="fetch-qa-vu">
        {textOutput && (
          <FetchAnswerData
            textInput={textOutput}
            onResult={(answer, error) => {
              setResultOutput(answer);
              setError(error);
            }}
          />
        )}
      </div>
      {/* <VideoSaver textOutput={textOutput} /> */}
      <div className="result-output">
        {resultOutput && (
          <TextOutput
            id="resultyOutput"
            value={resultOutput}
            rows={15}
            testid="result-output"
          />
        )}
      </div>
    </div>
  );
}

export default VideoUploader;
