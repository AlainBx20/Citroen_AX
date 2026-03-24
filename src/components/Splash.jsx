import React from 'react';

export default function Splash() {
  return (
    <div className="splash-screen">
      <div className="splash-ax-hero">AX</div>
      <div className="splash-content">
        <div className="citroen-chevron-css">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 50L50 10L90 50" stroke="#FF3B3B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 80L50 40L90 80" stroke="#FF3B3B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="splash-logo">CITROËN</div>
        <div className="splash-progress-bar">
          <div className="splash-progress-inner"></div>
        </div>
      </div>
      <div className="splash-footer">SYSTEM READY | CITROËN AX PRO</div>
    </div>
  );
}
