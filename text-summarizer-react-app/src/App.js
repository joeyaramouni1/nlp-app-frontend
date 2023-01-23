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
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    console.log("useEffect hook is triggered");
    if (!loggedIn) {
      navigate("/summarize");
    }
  }, [loggedIn]);

  return (
    <div>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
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
