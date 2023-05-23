import NavBar from "./components/NavBar";
import TextSummarizer from "./components/TextSummarizer";
import QuestionAnswering from "./components/QuestionAnswering";
import VideoUpload from "./components/VideoUpload";
import HomePage from "./components/HomePage";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import SavedDocuments from "./components/SavedDocuments";
import FetchDescriptionData from "./components/api/FetchDescriptionData";
import React from "react";
import ReactGA from "react-ga";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import { withAuth } from "./withAuth.js";

ReactGA.initialize(process.env.REACT_APP_GA_TRACKING_CODE);

function App() {
  ReactGA.pageview(window.location.pathname + window.location.search);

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
        <Route path="/upload" element={<ProtectedVideoUpload />} />
        <Route path="/summarize" element={<ProtectedTextSummarizer />} />
        <Route path="/answer" element={<ProtectedQuestionAnswering />} />
        <Route path="/saved-documents" element={<ProtectedSavedDocuments />} />
        <Route
          path="/users/items/:itemId"
          element={<ProtectedFetchDescriptionData />}
        />
      </Routes>
    </div>
  );
}

export default App;
