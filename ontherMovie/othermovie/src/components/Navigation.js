import React from "react";
import { Link } from "react-router-dom";
import "./Navigation.css";
function Navigation() {
  return (
    <div className="Navigate">
      <Link to="/" className="home">
        Home
      </Link>
      <Link to="/about" className="about">
        About
      </Link>
    </div>
  );
}

export default Navigation;
