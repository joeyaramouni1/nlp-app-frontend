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
    <div>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
      {isLoading && <div>Loading...</div>}
      {textOutput && (
        <div>
          <h3>Text Output:</h3>
          <p>{textOutput}</p>
        </div>
      )}
    </div>
  );
}

export default VideoUploader;
