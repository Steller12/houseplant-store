import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css'; // We'll create this file next

const LandingPage = () => {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <h1 className="company-name">Verde</h1>
        <p className="company-paragraph">
          Your one-stop shop for beautiful, healthy houseplants. Bring nature indoors.
        </p>
        <Link to="/products">
          <button className="get-started-btn">Get Started</button>
        </Link>
      </header>
    </div>
  );
};

export default LandingPage;