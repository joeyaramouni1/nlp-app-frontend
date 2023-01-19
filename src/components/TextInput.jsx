import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function TextInput({ onSubmit }) {
  const [text, setText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(text);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="textInput">Enter Paragraph</label>
        <textarea
          className="form-control"
          id="textInput"
          rows="5"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
    </form>
  );
}
