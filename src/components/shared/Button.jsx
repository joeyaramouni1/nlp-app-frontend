import React from "react";
import SpinnerComponent from "./SpinnerComponent";

function Button({ onClick, children, testid, isLoading }) {
  return (
    <button
      onClick={onClick}
      data-testid={testid}
      className={`${isLoading ? "disabled" : ""} btn btn-spin btn-primary mb-5`}
      disabled={isLoading}
    >
      <SpinnerComponent isLoading={isLoading} children={children} />
    </button>
  );
}

export default Button;
