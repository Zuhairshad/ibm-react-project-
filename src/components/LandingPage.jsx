import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-page">
            <div className="landing-content glass-morphism">
                <h1>Paradise Nursery</h1>
                <p className="company-description">
                    Welcome to Paradise Nursery, your number one source for all things green!
                    We're dedicated to giving you the very best of houseplants, with a focus on
                    air quality, medicinal benefits, and aesthetic beauty. Founded in 2023,
                    Paradise Nursery has come a long way from its beginnings.
                </p>
                <p className="tagline">Breathe easy, live green.</p>
                <button className="get-started-btn" onClick={() => navigate('/products')}>
                    Get Started
                </button>
            </div>
        </div>
    );
};

export default LandingPage;
