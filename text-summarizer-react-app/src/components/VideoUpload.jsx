import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function VideoUploader() {
  const [file, setFile] = useState(null);
  const [textOutput, setTextOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  function handleFileChange(event) {
    setError("");
    setFile(event.target.files[0]);
  }

  async function handleUpload() {
    setError("");
    setIsLoading(true);
    setTextOutput("");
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
  return (
    <div className="form-group">
      <br />
      <br />
      <input data-testid="file" type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
      {isLoading && <div>Loading...</div>}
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
        rows="20"
        value={textOutput}
        readOnly
      />
    </div>
  );
}

export default VideoUploader;
