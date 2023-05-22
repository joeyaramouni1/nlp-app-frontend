import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../shared/ErrorMessage";
import Button from "../shared/Button";

function FetchConvertData({ file, youtubeLink, error, onResult }) {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [isLoading, setIsLoading] = useState(false);
  const timeoutSec = 10 * 60;

  const navigate = useNavigate();

  const Timeout = (time) => {
    let controller = new AbortController();
    setTimeout(() => controller.abort(), time * 1000);
    return controller;
  };

  // Handle button click and send request to the server
  async function handleUpload() {
    onResult("", "");
    setIsLoading(true);

    try {
      let data;
      let res;
      if ((file && youtubeLink) || (!file && !youtubeLink)) {
        setIsLoading(false);
        onResult(
          "",
          "Please either upload a video file or provide a YouTube link"
        );
        return;
      } else if (file) {
        // upload video
        data = new FormData();
        data.append("file", file);
        res = await fetch(apiUrl + "/upload", {
          method: "POST",
          body: data,
          credentials: "include",
          signal: Timeout(timeoutSec).signal,
        });
      } else {
        // provide youtube link
        data = { link: youtubeLink };
        res = await fetch(apiUrl + "/upload_youtube", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
          credentials: "include",
          signal: Timeout(timeoutSec).signal,
        });
      }
      const output = await res;
      if (output.status === 200) {
        return output.json().then((output) => {
          setIsLoading(false);
          onResult(output.convert, "");
        });
      } else if (output.status === 401) {
        navigate("/login");
      } else if (output.status === 400) {
        return output.json().then((output) => {
          onResult("", output.detail);
          setIsLoading(false);
        });
      } else {
        throw new Error("An unknown error occurred");
      }
    } catch (error) {
      onResult("", error.message);
      setIsLoading(false);
    }
  }

  return (
    <>
      <div className="button-vu">
        <Button
          onClick={handleUpload}
          children="Convert"
          isLoading={isLoading}
        />
      </div>
      <div className="error-vu">
        <ErrorMessage error={error} testid={"error-message"} />
      </div>
    </>
  );
}

export default FetchConvertData;
