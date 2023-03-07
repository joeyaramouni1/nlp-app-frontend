import React, { useState } from "react";
import TextOutput from "../shared/TextOutput";
import FetchConvertData from "../api/FetchConvertData";
import "../../styles/video/VideoConverter.css";

function VideoConverter({ onResult }) {
  // convert
  const [file, setFile] = useState(null);
  const [youtubeLink, setYoutubeLink] = useState("");
  const [error, setError] = useState("");
  const [textOutput, setTextOutput] = useState("");

  function handleFileChange(event) {
    setError("");
    setFile(event.target.files[0]);
  }

  return (
    <div className="parent-vu">
      <div className="upload-video-vu">
        <input data-testid="file" type="file" onChange={handleFileChange} />
      </div>
      <div className="upload-separation-vu">OR</div>
      <div className="provide-video-link-vu">
        <input
          data-testid="text"
          type="text"
          placeholder="Enter YouTube link"
          onChange={(e) => setYoutubeLink(e.target.value)}
        />
      </div>
      <div className="fetch-conversion-vu">
        <FetchConvertData
          file={file}
          youtubeLink={youtubeLink}
          error={error}
          onResult={(conversion, error) => {
            setTextOutput(conversion);
            setError(error);
            onResult(conversion);
          }}
        />
      </div>
      <div className="output-video-vu">
        <TextOutput
          id="textOutput"
          label="Text Output"
          value={textOutput}
          rows={15}
          testid="convert-output"
        />
      </div>
    </div>
  );
}

export default VideoConverter;
