import "bootstrap/dist/css/bootstrap.min.css";
import SubmitButton from "./SubmitButton";

import React, { Component } from "react";

class TextInput extends Component {
  constructor(props) {
    super(props);
    this.state = { text: "" };
  }

  handleSubmit = (event) => {
    event.preventDefault();
    this.props.onSubmit(this.state.text);
  };

  handleChange = (event) => {
    this.setState({ text: event.target.value });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <div className="form-group">
          <label htmlFor="textInput">Enter Paragraph</label>
          <textarea
            className="form-control"
            id="textInput"
            rows="5"
            value={this.state.text}
            onChange={this.handleChange}
          />
        </div>
        <SubmitButton onClick={this.handleSubmit} />
      </form>
    );
  }
}

export default TextInput;
