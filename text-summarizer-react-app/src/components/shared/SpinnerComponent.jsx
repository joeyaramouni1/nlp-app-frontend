import React from "react";
import { Spinner } from "react-bootstrap";

function SpinnerComponent({ isLoading, testid }) {
  return isLoading ? (
    <Spinner animation="border" variant="primary" data-testid={testid} />
  ) : null;
}

export default SpinnerComponent;
