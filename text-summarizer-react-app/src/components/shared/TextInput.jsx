import React from "react";

function TextInput({ id, label, value, rows, onChange, testid }) {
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
        onChange={onChange}
        data-testid={testid}
      />
    </div>
  );
}

export default TextInput;
