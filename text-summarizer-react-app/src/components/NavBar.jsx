import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { checkToken } from "../withAuth";

export default function NavBar() {
  const navigate = useNavigate();
  const token = checkToken();
  const [isCollapsed, setIsCollapsed] = useState(true);

  useEffect(() => {
    setIsCollapsed(true);
  }, [window.location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <Link className="navbar-brand" to="/">
        Text Analysis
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
          {!token && (
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/login">
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/users">
                  Sign Up
                </Link>
              </li>
            </>
          )}
          {token && (
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/summarize">
                  Summarization
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/answer">
                  Question Answering
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/upload">
                  Video Analysis
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/saved-documents">
                  Saved Documents
                </Link>
              </li>
            </>
          )}
        </ul>
        {token && (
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
