import React from 'react';

export default function SpeedGauge({ speed, theme }) {
  const maxSpeed = 160;
  const radius = 170;
  const stroke = 18;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;
  const sweepAngle = 270;
  const startAngle = 135;
  
  // Progress calculation
  const speedRatio = Math.min(speed, maxSpeed) / maxSpeed;
  const strokeDashoffset = circumference - (speedRatio * 0.75 * circumference);
  const isDark = theme === 'dark';

  // Tick calculation for a "luxury racing" look
  const ticks = [];
  for (let i = 0; i <= maxSpeed; i += 10) {
    const angle = (i / maxSpeed) * sweepAngle + startAngle;
    const rad = (angle * Math.PI) / 180;
    const isMajor = i % 20 === 0;
    const len = isMajor ? 25 : 12;
    const x1 = 200 + (radius - 5) * Math.cos(rad);
    const y1 = 200 + (radius - 5) * Math.sin(rad);
    const x2 = 200 + (radius - 5 - len) * Math.cos(rad);
    const y2 = 200 + (radius - 5 - len) * Math.sin(rad);
    ticks.push({ val: i, x1, y1, x2, y2, isMajor, angle });
  }

  const needleAngle = speedRatio * sweepAngle + startAngle;

  return (
    <div className="elite-gauge-container">
      <svg className="elite-gauge-svg" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="activeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffaa00" />
            <stop offset="100%" stopColor="#ff0000" />
          </linearGradient>
          <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <radialGradient id="hubGradient">
            <stop offset="0%" stopColor="#333" />
            <stop offset="100%" stopColor="#000" />
          </radialGradient>
        </defs>

        {/* Dynamic Shadow Background */}
        <circle cx="200" cy="200" r={radius} fill="rgba(0,0,0,0.4)" />
        
        {/* Track Background */}
        <circle
          cx="200" cy="200" r={normalizedRadius}
          fill="none" stroke={isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.06)"}
          strokeWidth={stroke + 2}
          strokeDasharray={`${0.75 * circumference} ${circumference}`}
          transform={`rotate(${startAngle} 200 200)`}
          strokeLinecap="round"
        />

        {/* Numeric Markers & Ticks */}
        {ticks.map((t, i) => (
          <g key={i}>
            <line 
              x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} 
              stroke={t.val <= speed ? 'var(--primary-color)' : (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.12)')} 
              strokeWidth={t.isMajor ? "4" : "1"}
              style={{ transition: 'stroke 0.3s ease' }}
            />
            {t.isMajor && (
              <text 
                x={t.x2} y={t.y2} textAnchor="middle" fontSize="16" fontWeight="950" 
                fill={t.val <= speed ? "#fff" : (isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.25)')}
                style={{ 
                  transform: `translate(${Math.cos(t.angle * Math.PI / 180) * -30}px, ${Math.sin(t.angle * Math.PI / 180) * -30}px)`,
                  transition: 'fill 0.3s ease'
                }}
              >
                {t.val}
              </text>
            )}
          </g>
        ))}

        {/* Main Progress Arc */}
        <circle
          cx="200" cy="200" r={normalizedRadius}
          fill="none" stroke="url(#activeGradient)" strokeWidth={stroke}
          strokeDasharray={circumference}
          style={{ 
            strokeDashoffset,
            transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            filter: speed > 2 ? 'url(#neonGlow)' : 'none'
          }}
          transform={`rotate(${startAngle} 200 200)`}
          strokeLinecap="round"
        />

        {/* Glowing Needle Display */}
        <g style={{ transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)', transform: `rotate(${needleAngle}deg)`, transformOrigin: '200px 200px' }}>
          <path d="M 200 200 L 360 200" stroke="var(--primary-color)" strokeWidth="4" strokeLinecap="round" style={{ filter: 'url(#neonGlow)' }} />
          <path d="M 200 200 L 160 200" stroke="var(--primary-color)" strokeWidth="2" opacity="0.3" strokeLinecap="round" />
        </g>

        {/* Pro Instrument Hub */}
        <circle cx="200" cy="200" r="15" fill="url(#hubGradient)" stroke="var(--primary-color)" strokeWidth="2" />
        
        {/* Speed Digital Overlay - Ultra clean & small */}
        <text x="200" y="250" textAnchor="middle" fill="#fff" fontSize="38" fontWeight="950" className="digital-text">
          {Math.round(speed)}
        </text>
        <text x="200" y="268" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontWeight="900" letterSpacing="4">
          KM / HOUR
        </text>
      </svg>
    </div>
  );
}
