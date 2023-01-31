import React from "react";

function Button({ onClick, children }) {
  return (
    <div className="form-group">
      <button onClick={onClick}>{children}</button>
    </div>
  );
}

export default Button;
