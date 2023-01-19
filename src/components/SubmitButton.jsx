import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

class SubmitButton extends Component {
  render() {
    return (
      <button className="btn btn-primary" onClick={this.props.onClick}>
        Summarize
      </button>
    );
  }
}

export default SubmitButton;
