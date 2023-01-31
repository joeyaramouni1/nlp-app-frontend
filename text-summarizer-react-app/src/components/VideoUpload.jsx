import React, { useState } from "react";
import TextOutput from "./shared/TextOutput";
import FetchConvertData from "./api/FetchConvertData";

function VideoUploader() {
  const [file, setFile] = useState(null);
  const [textOutput, setTextOutput] = useState("");
  const [error, setError] = useState("");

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

      <TextOutput
        id="textOutput"
        label="Text Output"
        value={textOutput}
        rows={15}
        testid="text-output"
      />
    </div>
  );
}

export default VideoUploader;
