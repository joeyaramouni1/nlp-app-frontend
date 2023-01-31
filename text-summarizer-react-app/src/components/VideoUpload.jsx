import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchTextSummary } from "../utility/api";
import { Spinner } from "react-bootstrap";

function VideoUploader() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // upload
  const [file, setFile] = useState(null);
  const [textOutput, setTextOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // summarize
  const [summarizedText, setSummarizedText] = useState("");
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [errorSummary, setErrorSummary] = useState("");

  function handleFileChange(event) {
    setError("");
    setFile(event.target.files[0]);
  }

  async function handleUpload() {
    setError("");
    setIsLoading(true);
    setTextOutput("");
    setSummarizedText("");
    const data = new FormData();
    data.append("file", file);

    try {
      const res = await fetch("http://0.0.0.0:8000/upload", {
        method: "POST",
        body: data,
        headers: {
          authorization: `${token}`,
        },
      });

      const output = await res;
      console.log("we are here");
      if (output.status === 200) {
        return output.json().then((output) => {
          setTextOutput(output.convert);
          setError("");
          setIsLoading(false);
        });
      } else if (output.status === 401) {
        navigate("/login");
      } else if (output.status === 400) {
        return output.json().then((output) => {
          setError(output.detail);
          setIsLoading(false);
        });
      } else {
        throw new Error("An unknown error occurred");
      }
    } catch (error) {
      setError(error.message);
      setIsLoading(false);
    }
  }

  function handleSummarize() {
    fetchTextSummary(
      textOutput,
      setSummarizedText,
      setErrorSummary,
      setIsSummarizing,
      token,
      navigate
    );
  }
  return (
    <div className="form-group">
      <br />
      <br />
      <input data-testid="file" type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
      {isLoading && <Spinner animation="border" variant="primary" />}
      <br />
      <br />
      <label className="large-text" htmlFor="textOutput">
        Text Output
      </label>
      {error && (
        <p data-testid="error-message" className="error">
          {error}
        </p>
      )}
      <textarea
        data-testid="text-output"
        className="form-control"
        id="textOutput"
        rows="10"
        value={textOutput}
        readOnly
      />
      <br />
      <br />
      {textOutput !== "" && (
        <div>
          {errorSummary && <p className="error"> {error}</p>}
          <button onClick={handleSummarize}>Summarize</button>
          {isSummarizing && <Spinner animation="border" variant="primary" />}
          <br />
          <br />
          <label className="large-text" htmlFor="summarizedText">
            Summarized Text
          </label>
          <textarea
            data-testid="summarized-text"
            className="form-control"
            id="summarizedText"
            rows="10"
            value={summarizedText}
            readOnly
          />
        </div>
      )}
    </div>
  );
}

export default VideoUploader;
