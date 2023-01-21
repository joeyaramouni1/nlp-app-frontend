import ReactPlayer from "react-player";
import { Form, FormControl } from "react-bootstrap";
import { useState } from "react";

function YouTubePlayer() {
  const [url, setUrl] = useState("");

  return (
    <div>
      <Form>
        <FormControl
          type="text"
          placeholder="Enter YouTube video URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </Form>
      {url && <ReactPlayer url={url} controls={true} />}
    </div>
  );
}

export default YouTubePlayer;
