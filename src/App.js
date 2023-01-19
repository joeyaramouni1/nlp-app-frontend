import React from "react";
import NavBar from "./components/NavBar";
import TextInput from "./components/TextInput";
import TextOutput from "./components/TextOutput";
import SubmitButton from "./components/SubmitButton";
import "./App.css";

function App() {
  return (
    <React.Fragment>
      <NavBar />
      <br />
      <TextInput />
      <br />
      <SubmitButton />
      <br />
      <br />
      <TextOutput />
    </React.Fragment>
  );
}

export default App;
