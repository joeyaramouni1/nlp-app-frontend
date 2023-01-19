import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function TextOutput({ text }) {
  return (
    <div>
      <textarea
        className="form-control"
        id="textOutput"
        rows="3"
        value={text}
      />
    </div>
  );
}
