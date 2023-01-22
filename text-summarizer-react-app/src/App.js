import NavBar from "./components/NavBar";
import TextSummarizer from "./components/TextSummarizer";
import QuestionAnswering from "./components/QuestionAnswering";
import VideoPlayer from "./components/VideoPlayer";
import VideoUpload from "./components/VideoUpload";
import HomePage from "./components/HomePage";
import SignUp from "./components/SignUp";
import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/summarize" element={<TextSummarizer />} />
        <Route path="/answer" element={<QuestionAnswering />} />
        <Route path="/watch" element={<VideoPlayer />} />
        <Route path="/upload" element={<VideoUpload />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
