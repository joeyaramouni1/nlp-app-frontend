// components/Feedback.js
import React, { useState } from "react";
import "../styles/Feedback.css";

const Feedback = () => {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    // Replace this with an actual api call
    console.log(feedback);
    setFeedback("");
  };

  return (
    <div className="feedback-container">
      <h1 className="feedback-header">We Value Your Feedback</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="feedback">
          <textarea
            id="feedback"
            name="feedback"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            required
            className="feedback-textarea"
          />
        </label>
        <button type="submit" className="feedback-submit-button">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Feedback;
