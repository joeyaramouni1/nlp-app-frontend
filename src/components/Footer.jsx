import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="parent-footer">
      <div className="container-footer">
        <span className="copywrite-footer">
          &copy; {currentYear} SummarQ. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
