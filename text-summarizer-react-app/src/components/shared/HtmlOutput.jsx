import React from "react";

const HtmlOutput = ({ html, testid }) => (
  <div>
    {html ? (
      <div dangerouslySetInnerHTML={{ __html: html }} data-testid={testid} />
    ) : null}
  </div>
);

export default HtmlOutput;
