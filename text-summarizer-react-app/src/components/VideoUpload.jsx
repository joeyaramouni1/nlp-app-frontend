import React, { useState } from "react";
import "../styles/VideoUpload.css";
import VideoConverter from "./video/VideoConverter";
import VideoSummarization from "./video/VideoSummarization";
import VideoQA from "./video/VideoQA";

function VideoUploader() {
  // convert
  const [textOutput, setTextOutput] = useState("");

  return (
    <div className="parent-vu">
      <VideoConverter
        onResult={(conversion) => {
          setTextOutput(conversion);
        }}
      />
      <VideoSummarization textOutput={textOutput} />
      <VideoQA textOutput={textOutput} />
    </div>
  );
}

export default VideoUploader;
