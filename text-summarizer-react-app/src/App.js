import NavBar from "./components/NavBar";
import TextSummarizer from "./components/TextSummarizer";
import QuestionAnswering from "./components/QuestionAnswering";
import VideoPlayer from "./components/VideoPlayer";
import VideoUpload from "./components/VideoUpload";
import HomePage from "./components/HomePage";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import { useState } from "react";
import withAuth from "./withAuth.js";

function App() {
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  const logout = () => {
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
  };

  const ProtectedTextSummarizer = withAuth(TextSummarizer);
  const ProtectedQuestionAnswering = withAuth(QuestionAnswering);
  const ProtectedVideoPlayer = withAuth(VideoPlayer);
  const ProtectedVideoUpload = withAuth(VideoUpload);

  return (
    <div>
      <NavBar logout={logout} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/users" element={<SignUp />} />
        <Route path="/summarize" element={<ProtectedTextSummarizer />} />
        <Route path="/answer" element={<ProtectedQuestionAnswering />} />
        <Route path="/watch" element={<ProtectedVideoPlayer />} />
        <Route path="/upload" element={<ProtectedVideoUpload />} />
      </Routes>
    </div>
  );
}

export default App;
