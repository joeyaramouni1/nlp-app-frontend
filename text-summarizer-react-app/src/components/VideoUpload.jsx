import React, { useState } from "react";
import TextOutput from "./shared/TextOutput";
import FetchConvertData from "./api/FetchConvertData";
import FetchSummaryData from "./api/FetchSummaryData";

function VideoUploader() {
  // convert
  const [file, setFile] = useState(null);
  const [textOutput, setTextOutput] = useState("");
  const [error, setError] = useState("");

  // summarize
  const [summaryError, setSummaryError] = useState("");
  const [summaryOutput, setSummaryOutput] = useState("");

  function handleFileChange(event) {
    setError("");
    setFile(event.target.files[0]);
  }

  return (
    <div className="form-group">
      <br />
      <br />
      <input data-testid="file" type="file" onChange={handleFileChange} />
      <br />
      <br />
      <FetchConvertData
        file={file}
        error={error}
        onResult={(conversion, error) => {
          setTextOutput(conversion);
          setError(error);
        }}
      />
      <br />
      <TextOutput
        id="textOutput"
        label="Text Output"
        value={textOutput}
        rows={15}
        testid="convert-output"
      />
      <br />
      {textOutput && (
        <>
          <FetchSummaryData
            textInput={textOutput}
            error={summaryError}
            onResult={(summaryOutput, summaryError) => {
              setSummaryOutput(summaryOutput);
              setSummaryError(summaryError);
            }}
          />
          <TextOutput
            id="textOutput"
            label="Summary"
            value={summaryOutput}
            rows={15}
            testid="summary-output"
          />
        </>
      )}
    </div>
  );
}

export default VideoUploader;
