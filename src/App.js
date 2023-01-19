import React, { Component } from "react";
import NavBar from "./components/NavBar";
import TextInput from "./components/TextInput";
import TextOutput from "./components/TextOutput";
import SubmitButton from "./components/SubmitButton";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = { text: "" };
  }

  handleSubmit = (inputText) => {
    this.setState({ text: inputText });
  };

  render() {
    return (
      <div>
        <TextInput onSubmit={this.handleSubmit} />
        <SubmitButton onClick={() => this.handleSubmit(this.state.text)} />
        <TextOutput text={this.state.text} />
      </div>
    );
  }
}

export default App;
