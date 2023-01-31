import React from "react";
import { Spinner } from "react-bootstrap";

function SpinnerComponent({ isLoading }) {
  return isLoading ? <Spinner animation="border" variant="primary" /> : null;
}

export default SpinnerComponent;
