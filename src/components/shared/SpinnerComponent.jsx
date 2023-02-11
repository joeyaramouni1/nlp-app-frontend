import React from "react";

function SpinnerComponent({ isLoading, testid = "spinner", children }) {
  return isLoading ? (
    <span
      className="spinner-border spinner-border-sm mr-2"
      data-testid={testid}
    />
  ) : (
    children
  );
}

export default SpinnerComponent;
