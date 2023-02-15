import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/HomePage.css";

const HomePage = () => {
  return (
    <div className="parent-homepage">
      <div className="jumbotron jumbotron-fluid text-center">
        <h1 className="display-4">Welcome to SummarQ</h1>
        <p className="lead">This is an app that will help you analyze text</p>
        <hr className="my-4" />
        <p>
          It will allow you to summarize text, answer questions, convert video
          to text, and more!
        </p>
        <p className="lead">
          <a className="btn btn-primary btn-lg" href="/summarize" role="button">
            Get Started
          </a>
        </p>
      </div>
    </div>
  );
};

export default HomePage;
