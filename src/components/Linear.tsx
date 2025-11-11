import { useState } from "react";
import Nav from "./Nav";
import Graph from "./Graph";

function Linear() {
  const [showGraph, setShowGraph] = useState(false);
  const [gradient, setGradient] = useState("");
  const [yIntercept, setYIntercept] = useState("");

  return (
    <div id="main">
      <div id="container">
        <Nav />
        <p className="h2 libertinus-mono-regular mt-4">Linear: y = mx + c</p>
        <p className="info-text libertinus-mono-regular">
          Please provide the y - intercept value and the gradient to plot your
          line
        </p>
        <div className="input-container">
          <label>m = </label>
          <input
            className="user-input"
            value={gradient}
            onChange={(e) => setGradient(e.target.value)}
          />
          <label>c = </label>
          <input
            className="user-input"
            value={yIntercept}
            onChange={(e) => setYIntercept(e.target.value)}
          />
        </div>
        <button
          className="btn btn btn-outline-dark my-4"
          onClick={() => setShowGraph(true)}
        >
          Generate
        </button>
        {showGraph && <Graph m={parseInt(gradient)} c={parseInt(yIntercept)} />}
      </div>
    </div>
  );
}

export default Linear;
