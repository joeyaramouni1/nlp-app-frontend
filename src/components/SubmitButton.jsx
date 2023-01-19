import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function SubmitButton({ onClick }) {
  return (
    <button className="btn btn-primary" onClick={onClick}>
      Summarize
    </button>
  );
}
