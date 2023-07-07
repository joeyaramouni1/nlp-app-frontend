import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/text/TextDescription.css";

const TextDescription = () => {
  return (
    <div className="parent-td">
      <div className="text-center">
        <h1 className="title-td">
          Welcome to SummarQ, the AI tool for video and text summarization and
          Q&A
        </h1>
        <p className="description-td">
          SummarQ is a free ChatGPT-powered web app that helps users save time
          by summarizing videos and texts, and by providing answers to questions
          related to their content. SummarQ supports a wide variety of formats,
          including YouTube videos, PDFs, docx files, plain text, audio and
          video files, as well as web articles."
        </p>
        <hr className="my-4" />
        <p className="description-td">
          Say goodbye to lengthy video and text searches, and discover concise
          summaries and precise answers at your fingertips.
        </p>
      </div>
    </div>
  );
};

export default TextDescription;
