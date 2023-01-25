import React, { useState } from "react";

function VideoUploader() {
  const [file, setFile] = useState(null);
  const [textOutput, setTextOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleFileChange(event) {
    setFile(event.target.files[0]);
  }

  async function handleUpload() {
    setIsLoading(true);
    const data = new FormData();
    data.append("file", file);

    try {
      const res = await fetch("/upload", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      setTextOutput(json.convert);
    } catch (error) {
      console.error(error);
    }
    setIsLoading(false);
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
      <textarea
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
