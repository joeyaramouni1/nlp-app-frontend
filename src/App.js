import React, { Component } from "react";
import NavBar from "./components/NavBar";
import TextInput from "./components/TextInput";
import TextOutput from "./components/TextOutput";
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
        <NavBar />
        <TextInput text={this.state.text} onSubmit={this.handleSubmit} />
        <TextOutput text={this.state.text} />
      </div>
    );
  }
}

export default App;
