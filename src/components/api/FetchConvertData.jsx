import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../shared/ErrorMessage";
import Button from "../shared/Button";

function FetchConvertData({ file, error, onResult }) {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Handle button click and send request to the server
  async function handleUpload() {
    onResult("", "");
    setIsLoading(true);
    const data = new FormData();
    data.append("file", file);

    try {
      const res = await fetch(apiUrl + "/upload", {
        method: "POST",
        body: data,
        headers: {
          authorization: `${token}`,
        },
      });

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
