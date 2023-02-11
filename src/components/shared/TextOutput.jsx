import React from "react";

function TextOutput({ id, label, value, rows, testid }) {
  return (
    <div className="form-group">
      <label className="large-text" htmlFor={id}>
        {label}
      </label>
      <textarea
        className="form-control"
        id={id}
        rows={rows}
        value={value}
        data-testid={testid}
        readOnly
      />
    </div>
  );
}

export default TextOutput;
