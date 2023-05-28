import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/text/TextDescription.css";

const TextDescription = () => {
  return (
    <div className="parent-td">
      <div className="text-center">
        <h1 className="title-td">
          Welcome to SummarQ, the AI tool for web article summarization and Q&A
        </h1>
        <p className="description-td">
          SummarQ is a free ChatGPT-powered web app that simplifies text
          comprehension by providing intelligent summarization and accurate
          answers to your inquiries.
        </p>
        <hr className="my-4" />
        <p className="description-td">
          Say goodbye to lenghty paragraphs and discover concise summaries and
          precise answers at your fingertips.
        </p>
      </div>
    </div>
  );
};

export default TextDescription;
