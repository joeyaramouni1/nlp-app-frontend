import NavBar from "./components/NavBar";
import TextSummarizer from "./components/TextSummarizer";
import QuestionAnswering from "./components/QuestionAnswering";
import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" exact element={<TextSummarizer />} />
        <Route path="/summarize" element={<TextSummarizer />} />
        <Route path="/answer" element={<QuestionAnswering />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
