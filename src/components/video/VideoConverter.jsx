import React, { useState } from "react";
import TextOutput from "../shared/TextOutput";
import FetchConvertData from "../api/FetchConvertData";
import "../../styles/video/VideoConverter.css";
import UploadIcon from "../../images/add_attachment.png";
import CloseIcon from "../../images/remove_attachment.png";
import ReactGA from "react-ga4";

function VideoConverter({ onResult }) {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [youtubeLink, setYoutubeLink] = useState("");
  const [textOutput, setTextOutput] = useState("");

  function handleFileChange(event) {
    ReactGA.event({
      category: "User",
      action: "Clicked upload file button",
      label: "Button Label",
    });
    const uploadedFile = event.target.files[0];
    setFile(uploadedFile);
    setFileName("File");
  }

  function removeFile() {
    setFile(null);
    setFileName("");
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
          {fileName && (
            <div className="upload-video-file-info-vu">
              <span className="upload-video-file-name-vu">{fileName}</span>
              <button
                className="upload-video-remove-file-vu"
                onClick={removeFile}
              >
                <img
                  src={CloseIcon}
                  alt="Remove"
                  className="upload-video-close-icon-vu"
                />
              </button>
            </div>
          )}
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
            rows={10}
            testid="convert-output"
          />
        )}
      </div>
    </div>
  );
}

export default VideoConverter;
