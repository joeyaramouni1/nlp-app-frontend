import React from "react";
import "../../styles/video/VideoSaver.css";
import FetchSaveData from "../api/FetchSaveData";

function VideoSaver({ textOutput }) {
  return (
    <div>
      {textOutput && (
        <>
          <div className="fetch-save-vu">
            <FetchSaveData textInput={textOutput} />
          </div>
        </>
      )}
    </div>
  );
}

export default VideoSaver;
