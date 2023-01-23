import NavBar from "./components/NavBar";
import TextSummarizer from "./components/TextSummarizer";
import QuestionAnswering from "./components/QuestionAnswering";
import VideoPlayer from "./components/VideoPlayer";
import VideoUpload from "./components/VideoUpload";
import HomePage from "./components/HomePage";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import React from "react";
import { Routes, Route, BrowserRouter, Router } from "react-router-dom";
import "./App.css";
import { useState } from "react";

function App() {
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  const logout = () => {
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
  };

  return (
    <div>
      <NavBar logout={logout} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/users" element={<SignUp />} />
        {loggedIn && <Route path="/summarize" element={<TextSummarizer />} />}
        {loggedIn && <Route path="/answer" element={<QuestionAnswering />} />}
        {loggedIn && <Route path="/watch" element={<VideoPlayer />} />}
        {loggedIn && <Route path="/upload" element={<VideoUpload />} />}
      </Routes>
    </div>
  );
}

export default App;
