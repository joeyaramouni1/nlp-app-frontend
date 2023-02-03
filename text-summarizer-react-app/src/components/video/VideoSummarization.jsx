import React, { useState } from "react";
import TextOutput from "../shared/TextOutput";
import FetchSummaryData from "../api/FetchSummaryData";
import "../../styles/video/VideoSummarization.css";

function VideoSummarization({ textOutput }) {
  // summarize
  const [summaryOutput, setSummaryOutput] = useState("");
  const [summaryError, setSummaryError] = useState("");

  return (
    <div>
      {textOutput && (
        <>
          <div className="fetch-summarizer-vu">
            <FetchSummaryData
              textInput={textOutput}
              error={summaryError}
              onResult={(summaryOutput, summaryError) => {
                setSummaryOutput(summaryOutput);
                setSummaryError(summaryError);
              }}
            />
          </div>
          <div className="summarizer-output-vu">
            <TextOutput
              id="summaryOutput"
              value={summaryOutput}
              rows={10}
              testid="summary-output"
              label="Summary"
            />
          </div>
        </>
      )}
    </div>
  );
}

export default VideoSummarization;
