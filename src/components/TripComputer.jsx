import React, { useEffect, useState } from 'react';

/**
 * Displays total odometry and gas estimation.
 * Citroen AX 'Moteur Junior 205' (TU9 engine) uses ~6.0L / 100km on average.
 */
const CONSUMPTION_PER_100KM = 6.0;

export default function TripComputer({ sessionDistance }) {
  const [totalOdometry, setTotalOdometry] = useState(0);

  // Load existing odometry from local storage
  useEffect(() => {
    const saved = localStorage.getItem('citroen_ax_odometry');
    if (saved) {
      setTotalOdometry(parseFloat(saved));
    }
  }, []);

  // Sync session distance into total and save
  useEffect(() => {
    if (sessionDistance > 0) {
      const newTotal = totalOdometry + sessionDistance;
      localStorage.setItem('citroen_ax_odometry', newTotal.toFixed(3));
    }
  }, [sessionDistance]);

  const currentOdometry = totalOdometry + sessionDistance;
  
  // Calculate gas used (Total = Distance * (6.0/100))
  // For display, showing gas used in the current session is usually more intuitive.
  const sessionGasUsed = sessionDistance * (CONSUMPTION_PER_100KM / 100);

  return (
    <div className="panels-grid">
      <div className="panel digital-text">
        <span className="panel-label">Moteur Junior Gas</span>
        <div>
          <span className="panel-value">{sessionGasUsed.toFixed(2)}</span>
          <span className="panel-unit">L (Used)</span>
        </div>
      </div>
      
      <div className="panel digital-text">
        <span className="panel-label">ODO</span>
        <div>
          <span className="panel-value">{currentOdometry.toFixed(1)}</span>
          <span className="panel-unit">km</span>
        </div>
      </div>

      <div className="panel digital-text">
        <span className="panel-label">Trip</span>
        <div>
          <span className="panel-value">{sessionDistance.toFixed(2)}</span>
          <span className="panel-unit">km</span>
        </div>
      </div>

      <div className="panel digital-text">
        <span className="panel-label">Engine</span>
        <div>
          <span className="panel-value" style={{ color: '#4CAF50' }}>TU9</span>
          <span className="panel-unit">1.0L</span>
        </div>
      </div>
    </div>
  );
}
