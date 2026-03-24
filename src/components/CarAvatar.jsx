import React from 'react';

export default function CarAvatar({ speed, theme }) {
  const isMoving = speed > 2;
  const isHighSpeed = speed > 80;
  const isPastSunset = theme === 'light'; 
  
  // Logic: Day (Theme Dark) = White Car | Night (Theme Light) = Black Car
  const carColor = isPastSunset ? '#1a1b1e' : '#f0f2f5';
  const detailColor = isPastSunset ? '#333' : '#ccc';
  
  const roadSpeed = speed > 0 ? Math.max(0.2, 2 / (speed / 10)) : 0;
  
  return (
    <div className="car-avatar-container">
      <div className="road-perspective">
        <div 
          className="road-lines" 
          style={{ 
            animationDuration: isMoving ? `${roadSpeed}s` : '0s',
            opacity: isMoving ? 1 : 0.1
          }}
        ></div>
      </div>

      <div className={`car-body ${isHighSpeed ? 'vibrating-fast' : isMoving ? 'vibrating' : ''}`}>
        <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main Chassis */}
          <path d="M10 40C10 35 15 30 25 28H75C85 30 90 35 90 40V50H10V40Z" fill={carColor} stroke={detailColor} strokeWidth="1" />
          {/* Roof */}
          <path d="M28 28L35 12H65L72 28H28Z" fill={carColor} stroke={detailColor} strokeWidth="1" />
          {/* Rear Window */}
          <path d="M35 14L40 26H60L65 14H35Z" fill="rgba(0,0,0,0.4)" stroke={detailColor} strokeWidth="0.5" />
          {/* Taillights */}
          <rect x="12" y="42" width="12" height="4" rx="1" fill={isMoving ? "#FF3B3B" : "#800"} className={isMoving ? 'taillight-glow' : ''} />
          <rect x="76" y="42" width="12" height="4" rx="1" fill={isMoving ? "#FF3B3B" : "#800"} className={isMoving ? 'taillight-glow' : ''} />
        </svg>
      </div>

      <div className="speed-blast-container">
        {isHighSpeed && <div className="speed-lines"></div>}
      </div>
    </div>
  );
}
