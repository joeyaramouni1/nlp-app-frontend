import React, { useState } from "react";
import TextOutput from "../shared/TextOutput";
import FetchConvertData from "../api/FetchConvertData";
import "../../styles/video/VideoConverter.css";
import UploadIcon from "../../images/attachment.png";

function VideoConverter({ onResult }) {
  // convert
  const [file, setFile] = useState(null);
  const [youtubeLink, setYoutubeLink] = useState("");
  const [textOutput, setTextOutput] = useState("");

  function handleFileChange(event) {
    setFile(event.target.files[0]);
  }

  return (
    <div className="parent-vu">
      <div className="upload-video-vu">
        <label htmlFor="upload" className="upload-video-button-vu">
          <span
            className="upload-video-icon-vu"
            style={{ backgroundImage: `url(${UploadIcon})` }}
          ></span>
          <input
            id="upload"
            data-testid="file"
            type="file"
            onChange={handleFileChange}
          />
        </label>
      </div>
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
          onResult={(conversion, error) => {
            setTextOutput(conversion);
            onResult(conversion, error);
          }}
        />
      </div>
      <div className="output-video-vu">
        {textOutput && (
          <TextOutput
            id="textOutput"
            value={textOutput}
            rows={15}
            testid="convert-output"
          />
        )}
      </div>
    </div>
  );
}

export default VideoConverter;
