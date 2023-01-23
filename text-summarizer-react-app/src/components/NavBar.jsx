import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <Link className="navbar-brand" to="/">
        Text Analysis
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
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
            <Link className="nav-link" to="/watch">
              Video Player
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/upload">
              Video Analysis
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
