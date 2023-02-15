import NavBar from "./components/NavBar";
import TextSummarizer from "./components/TextSummarizer";
import QuestionAnswering from "./components/QuestionAnswering";
import VideoUpload from "./components/VideoUpload";
import HomePage from "./components/HomePage";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import SavedDocuments from "./components/SavedDocuments";
import FetchDescriptionData from "./components/api/FetchDescriptionData";
import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import { withAuth } from "./withAuth.js";

function App() {
  // useEffect(() => {
  //   document.title = "SummarQ";
  // }, []);

  const ProtectedTextSummarizer = withAuth(TextSummarizer);
  const ProtectedQuestionAnswering = withAuth(QuestionAnswering);
  const ProtectedVideoUpload = withAuth(VideoUpload);
  const ProtectedSavedDocuments = withAuth(SavedDocuments);
  const ProtectedFetchDescriptionData = withAuth(FetchDescriptionData);

  return (
    <div>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/users" element={<SignUp />} />
        <Route path="/summarize" element={<ProtectedTextSummarizer />} />
        <Route path="/answer" element={<ProtectedQuestionAnswering />} />
        <Route path="/upload" element={<ProtectedVideoUpload />} />
        <Route path="/saved-documents" element={<ProtectedSavedDocuments />} />
        <Route
          path="/users/:userId/items/:itemId"
          element={<ProtectedFetchDescriptionData />}
        />
      </Routes>
    </div>
  );
}

export default App;
