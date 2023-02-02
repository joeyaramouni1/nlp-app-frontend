import React from "react";

function Button({ onClick, children, testid, isLoading }) {
  return (
    <button
      onClick={onClick}
      data-testid={testid}
      className={`${isLoading ? "disabled" : ""} btn btn-primary`}
      disabled={isLoading}
    >
      {isLoading ? (
        <span
          className="spinner-border spinner-border-sm mr-2"
          role="status"
          aria-hidden="true"
        ></span>
      ) : (
        children
      )}
    </button>
  );
}

export default Button;
