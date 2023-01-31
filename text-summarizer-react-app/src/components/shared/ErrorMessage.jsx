import React from "react";

function ErrorMessage({ error, testid }) {
  return error ? (
    <p className="error" data-testid={testid}>
      {error}
    </p>
  ) : null;
}

export default ErrorMessage;
