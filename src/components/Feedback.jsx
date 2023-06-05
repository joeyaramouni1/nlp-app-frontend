// components/Feedback.js
import React, { useState } from "react";
import "../styles/Feedback.css";

const Feedback = () => {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(feedback);
    fetch(apiUrl + "/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ content: feedback }),
    })
      .then((response) => {
        if (response.status === 200) {
          alert("Feedback submitted successfully!");
        } else {
          alert(
            "There was an issue submitting your feedback. Please try again later."
          );
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        alert(
          "There was an issue submitting your feedback. Please try again later."
        );
      });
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
