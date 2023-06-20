import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/video/VideoDescription.css";

const VideoDescription = () => {
  return (
    <div className="parent-vd">
      <div className="text-center">
        <h1 className="title-vd">
          Welcome to SummarQ's AI tool for video summarization and Q&A
        </h1>
        <p className="description-vd">
          SummarQ is a free ChatGPT-powered web app that helps users save time
          by summarizing videos and texts, and by providing answers to questions
          related to their content. SummarQ supports YouTube videos, text, audio
          and video files, as well as web articles.
        </p>
        <hr className="my-4" />
        <p className="description-vd">
          Say goodbye to lengthy video searches and paragraphs, and discover
          concise summaries and precise answers at your fingertips.
        </p>
      </div>
    </div>
  );
};

export default VideoDescription;
