import React from "react";

function ErrorMessage({ error }) {
  return error ? <p className="error">{error}</p> : null;
}

export default ErrorMessage;
