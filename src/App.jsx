import React, { useState, useEffect } from 'react';
import './App.css';
import Splash from './components/Splash';
import SpeedGauge from './components/SpeedGauge';
import CarAvatar from './components/CarAvatar';
import { useGps } from './hooks/useGps';

function App() {
  const [isEngineRunning, setIsEngineRunning] = useState(false);
  const telemetry = useGps(isEngineRunning);
  const { speed, distance, altitude, maxSpeed, avgSpeed, isReady, error } = telemetry;
  
  const [theme, setTheme] = useState('dark');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [startTime, setStartTime] = useState(null);
  const [duration, setDuration] = useState('00:00');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      const hour = now.getHours();
      if (hour >= 18 || hour < 6) {
        setTheme('light');
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        setTheme('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isEngineRunning && !startTime) {
      setStartTime(Date.now());
    } else if (!isEngineRunning) {
      setStartTime(null);
      setDuration('00:00');
    }
  }, [isEngineRunning]);

  useEffect(() => {
    let timer;
    if (isEngineRunning && startTime) {
      timer = setInterval(() => {
        const diff = Date.now() - startTime;
        const mins = Math.floor(diff / 60000).toString().padStart(2, '0');
        const secs = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
        setDuration(`${mins}:${secs}`);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isEngineRunning, startTime]);

  const toggleEngine = () => setIsEngineRunning(!isEngineRunning);
  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen();
    }
  };

  const odo = parseFloat(localStorage.getItem('citroen_ax_odometry') || 0);

  return (
    <div className="app-container">
      <Splash />
      
      <main className="dashboard">
        <header className="header-pro">
          <div className="status-capsule" onClick={handleFullscreen}>
            <div className={`dot ${isReady ? '' : 'offline'}`}></div>
            <span>LOCATE_{isReady ? 'ACTIVE' : 'LOCKED'}</span>
          </div>
          
          <div className="time-box">
            <div className="time-val digital-text">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
          
          <div className="status-capsule">
             <span>CITROËN AX PERFORMANCE V4.5</span>
          </div>
        </header>

        {/* Dynamic Telemetry Wing Left */}
        <div className="wing-container left">
          <div className="wing-panel">
            <span className="metric-label">Estimated Total ODO</span>
            <div className="metric-main digital-text">
              <span className="metric-val">{(odo + distance).toFixed(1)}</span>
              <span className="metric-unit">KM</span>
            </div>
          </div>
          <div className="wing-panel">
            <span className="metric-label">TU9 Fuel Consumed</span>
            <div className="metric-main digital-text">
              <span className="metric-val">{(distance * (6.0/100)).toFixed(2)}</span>
              <span className="metric-unit">LT</span>
            </div>
          </div>
        </div>

        {/* Master Performance Gauge with 3D Car Avatar */}
        <div className="instrument-center">
          <CarAvatar speed={speed} theme={theme} />
          <SpeedGauge speed={speed} theme={theme} />
        </div>

        {/* Dynamic Telemetry Wing Right */}
        <div className="wing-container right">
          <div className="wing-panel">
            <span className="metric-label">Trip Time Monitor</span>
            <div className="metric-main digital-text">
              <span className="metric-val">{duration}</span>
              <span className="metric-unit">M:S</span>
            </div>
          </div>
          <div className="wing-panel">
            <span className="metric-label">Session Max Peak</span>
            <div className="metric-main digital-text">
              <span className="metric-val">{Math.round(maxSpeed)}</span>
              <span className="metric-unit">KM/H</span>
            </div>
          </div>
        </div>

        <footer className="footer-row">
          <div style={{ position: 'absolute', left: '60px', bottom: '0', display: 'flex', gap: '20px' }}>
             <div className="digital-text" style={{ fontSize: '0.8rem', opacity: 0.5 }}>ALT: {Math.round(altitude)}M</div>
             <div className="digital-text" style={{ fontSize: '0.8rem', opacity: 0.5 }}>AVG: {avgSpeed}KM/H</div>
          </div>

          <button 
            className={`start-btn-pro ${isEngineRunning ? 'active' : ''}`} 
            onClick={toggleEngine}
          >
            {isEngineRunning ? 'ACTIVE' : 'START ENGINE'}
          </button>
        </footer>
      </main>

      {error && (
        <div style={{ position: 'fixed', bottom: '5px', left: '10px', fontSize: '0.4rem', opacity: 0.2 }}>
          GPS_FAILURE: {error}
        </div>
      )}
    </div>
  );
}

export default App;
