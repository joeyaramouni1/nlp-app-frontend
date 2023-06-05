import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import TextAnalysis from "./components/text/TextAnalysis";
import VideoAnalysis from "./components/video/VideoAnalysis";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import SavedDocuments from "./components/SavedDocuments";
import FetchDescriptionData from "./components/api/FetchDescriptionData";
import Feedback from "./components/Feedback";
import React from "react";
import ReactGA from "react-ga4";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import { withAuth } from "./withAuth.js";

ReactGA.initialize(process.env.REACT_APP_GA_TRACKING_CODE);

function App() {
  ReactGA.send(window.location.pathname + window.location.search);

  const ProtectedSavedDocuments = withAuth(SavedDocuments);
  const ProtectedFetchDescriptionData = withAuth(FetchDescriptionData);

  return (
    <div>
      <NavBar />
      <Routes>
        <Route path="/" element={<VideoAnalysis />} />
        <Route path="/summarize" element={<TextAnalysis />} />
        <Route path="/saved-documents" element={<ProtectedSavedDocuments />} />
        <Route path="/login" element={<Login />} />
        <Route path="/users" element={<SignUp />} />
        <Route
          path="/users/items/:itemId"
          element={<ProtectedFetchDescriptionData />}
        />
        <Route path="/feedback" element={<Feedback />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
