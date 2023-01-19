import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

class TextOutput extends Component {
  render() {
    return (
      <div>
        <textarea
          className="form-control"
          id="textOutput"
          rows="5"
          value={this.props.text}
          readOnly
        />
      </div>
    );
  }
}

export default TextOutput;
