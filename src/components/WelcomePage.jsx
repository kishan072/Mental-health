import React from 'react';

const WelcomePage = ({ onStart }) => {
    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            background: 'hsl(var(--background))',
            padding: '20px'
        }}>
            {/* Cute Plant SVG */}
            <div className="animate-fade-in" style={{ marginBottom: '2rem' }}>
                <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Pot */}
                    <path d="M60 120H140L130 180H70L60 120Z" fill="#E8C39E" stroke="#8B5E3C" strokeWidth="3" />
                    <path d="M55 120H145V130H55V120Z" fill="#D4A77E" stroke="#8B5E3C" strokeWidth="3" />

                    {/* Face */}
                    <circle cx="85" cy="150" r="3" fill="#5D4037" />
                    <circle cx="115" cy="150" r="3" fill="#5D4037" />
                    <path d="M95 155Q100 160 105 155" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="75" cy="155" r="4" fill="#FFB7B2" opacity="0.6" />
                    <circle cx="125" cy="155" r="4" fill="#FFB7B2" opacity="0.6" />

                    {/* Plant Stems */}
                    <path d="M100 120Q100 90 80 70" stroke="#6B8E23" strokeWidth="3" strokeLinecap="round" />
                    <path d="M100 120Q100 80 120 60" stroke="#6B8E23" strokeWidth="3" strokeLinecap="round" />
                    <path d="M100 120Q100 100 100 50" stroke="#6B8E23" strokeWidth="3" strokeLinecap="round" />

                    {/* Leaves */}
                    <ellipse cx="80" cy="70" rx="10" ry="15" fill="#8FBC8F" transform="rotate(-30 80 70)" />
                    <ellipse cx="120" cy="60" rx="10" ry="15" fill="#8FBC8F" transform="rotate(30 120 60)" />
                    <ellipse cx="100" cy="50" rx="12" ry="18" fill="#90EE90" />

                    {/* Flower */}
                    <circle cx="100" cy="40" r="8" fill="#FFB6C1" />
                    <circle cx="100" cy="40" r="4" fill="#FF69B4" />
                </svg>
            </div>

            <h1 className="animate-fade-in" style={{
                color: 'hsl(var(--text-main))',
                marginBottom: '0.5rem',
                animationDelay: '0.2s'
            }}>
                Welcome to your Safe Space
            </h1>

            <p className="animate-fade-in" style={{
                color: 'hsl(var(--text-muted))',
                marginBottom: '2rem',
                maxWidth: '400px',
                animationDelay: '0.4s'
            }}>
                A place to breathe, reflect, and grow. No judgment, just support.
            </p>

            <button
                onClick={onStart}
                className="btn-primary animate-fade-in"
                style={{
                    fontSize: '1.2rem',
                    padding: '16px 40px',
                    animationDelay: '0.6s'
                }}
            >
                Start Journaling
            </button>
        </div>
    );
};

export default WelcomePage;
