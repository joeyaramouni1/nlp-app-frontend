import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/video/VideoDescription.css";

const VideoDescription = () => {
  return (
    <div className="parent-vd">
      <div className="text-center">
        <h1 className="title-vd">
          Welcome to SummarQ, the AI tool for video summarization and Q&A
        </h1>
        <p className="description-vd">
          SummarQ is a free ChatGPT-powered web app that simplifies video
          content by providing intelligent video summarization and accurate
          answers to your questions.
        </p>
        <hr className="my-4" />
        <p className="description-vd">
          Say goodbye to lengthy video searches and discover concise summaries
          and precise answers at your fingertips. We currently support YouTube
          videos and file uploads with a 20-minute duration limit, and we are
          actively working to increase this limit soon.
        </p>
      </div>
    </div>
  );
};

export default VideoDescription;
