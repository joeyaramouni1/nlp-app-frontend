import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import logo from "../images/logo.png";
import "../styles/NavBar.css";

export default function NavBar() {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(true);
  const apiUrl = process.env.REACT_APP_API_URL;
  const isLoggedIn =
    localStorage.getItem("isLoggedIn") &&
    localStorage.getItem("isLoggedIn") === "true"
      ? true
      : false;

  const handleLogout = () => {
    fetch(apiUrl + "/users/logout", {
      credentials: "include",
    });
    setIsCollapsed(true);
    localStorage.setItem("isLoggedIn", false);
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white">
      <Link className="navbar-brand" to="/">
        <img src={logo} alt="SummarQ Logo" className="navbar-logo" />
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        onClick={() => setIsCollapsed(!isCollapsed)}
        aria-controls="navbarNav"
        aria-expanded={!isCollapsed}
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div
        className={`collapse navbar-collapse ${!isCollapsed ? "show" : ""}`}
        id="navbarNav"
      >
        <ul className="navbar-nav">
          {
            <>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/"
                  onClick={() => setIsCollapsed(true)}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/upload"
                  onClick={() => setIsCollapsed(true)}
                >
                  Video Analysis
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/summarize"
                  onClick={() => setIsCollapsed(true)}
                >
                  Summarization
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/answer"
                  onClick={() => setIsCollapsed(true)}
                >
                  Question Answering
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/saved-documents"
                  onClick={() => setIsCollapsed(true)}
                >
                  Saved Documents
                </Link>
              </li>
            </>
          }
        </ul>
        {!isLoggedIn && (
          <>
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/login"
                  onClick={() => setIsCollapsed(true)}
                >
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/users"
                  onClick={() => setIsCollapsed(true)}
                >
                  Sign Up
                </Link>
              </li>
            </ul>
          </>
        )}
        {isLoggedIn && (
          <ul className="navbar-nav ml-auto">
            <li className="nav-item">
              <button className="nav-link btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
}
