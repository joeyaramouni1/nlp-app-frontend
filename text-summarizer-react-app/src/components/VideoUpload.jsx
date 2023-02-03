import React, { useState } from "react";
import VideoConverter from "./video/VideoConverter";
import VideoSummarization from "./video/VideoSummarization";
import VideoQA from "./video/VideoQA";
import VideoSaver from "./video/VideoSaver";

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
      <VideoSaver textOutput={textOutput} />
    </div>
  );
}

export default VideoUploader;
