// components/Feedback.js
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/Feedback.css";
import ReactGA from "react-ga4";

const Feedback = () => {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [feedback, setFeedback] = useState("");
  const charLimit = 500;

  const handleSubmit = (event) => {
    ReactGA.event({
      category: "User",
      action: "Clicked feedback button",
      label: "Button Label",
    });
    event.preventDefault();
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
          toast.success("Feedback submitted successfully!");
          setFeedback("");
        } else {
          toast.error(
            "There was an issue submitting your feedback. Please try again later."
          );
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        toast.error(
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
            maxLength={charLimit}
            className="feedback-textarea"
            aria-label="Feedback"
          />
        </label>
        <div className="character-count">
          Characters left: {charLimit - feedback.length}
        </div>

        <button type="submit" className="feedback-submit-button">
          Submit
        </button>
      </form>
      <ToastContainer />
    </div>
  );
};

export default Feedback;
