import React from "react";
import "./App.css";
import bgImage from "./assets/library-bg.png";

function App() {
  return (
    <div className="app-container">
      <img
        src={bgImage}
        alt="Library Background"
        className="background-image"
      />

      {/* Decorative Border Overlay */}
      <div className="overlay-border"></div>

      {/* Navigation */}
      <nav className="navbar">
        <ul className="nav-links">
          <li>
            <a href="#about" className="nav-link">
              About
            </a>
          </li>
          <li>
            <a href="#events" className="nav-link">
              Events
            </a>
          </li>
          <li>
            <a href="#services" className="nav-link">
              Services
            </a>
          </li>
          <li>
            <a href="#contacts" className="nav-link">
              Contacts
            </a>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <main className="hero">
        <h2 className="title-top">Shri Ram</h2>
        <div className="title-middle">Digital</div>
        <h1 className="title-main">
          <span className="decorative-letter">L</span>ibrary
        </h1>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="hours">Everyday 9:00 am – 9:00 pm</div>
        <a href="#catalog" className="catalog-link">
          View catalog <span className="arrow">→</span>
        </a>
      </footer>
    </div>
  );
}

export default App;
