import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/HomePage.css";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="parent-homepage">
      <div className="jumbotron jumbotron-fluid text-center">
        <h1 className="display-4">Welcome to SummarQ</h1>
        <p className="lead">
          This is an app that will help you extract insights from text/video
        </p>
        <hr className="my-4" />
        <p>
          It will allow you to convert video to text, summarize text, answer
          questions, and more!
        </p>
        <p className="lead">
          <Link className="btn btn-primary btn-lg" to="/upload" role="button">
            {" "}
            Get Started
          </Link>
        </p>
      </div>
    </div>
  );
};

export default HomePage;
