import React from "react";
import ReactDOM from "react-dom/client";
import RubiksCube from "./RubiksCube";
import "./style.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <main className="page">
      <section className="intro">
        <p className="eyebrow">PORTFOLIO / EXPERIMENT 01</p>
        <h1>Ideas in motion.</h1>
        <p className="description">
          A small, continuously solving Rubik’s Cube.
        </p>
      </section>
      <div className="cube-wrap">
        <RubiksCube />
      </div>
    </main>
  </React.StrictMode>,
);