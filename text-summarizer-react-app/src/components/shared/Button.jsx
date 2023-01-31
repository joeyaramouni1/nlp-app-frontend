import React from "react";

function Button({ onClick, children, testid }) {
  return (
    <div className="form-group">
      <button onClick={onClick} data-testid={testid}>
        {children}
      </button>
    </div>
  );
}

export default Button;
