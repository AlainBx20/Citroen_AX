import { useState, useEffect } from 'react';

/**
 * Enhanced hook for Car Dashboard Telemetry
 */
export function useGps(isRunning) {
  const [telemetry, setTelemetry] = useState({
    speed: 0,
    distance: 0,
    heading: 0,
    altitude: 0,
    maxSpeed: 0,
    avgSpeed: 0,
    coords: null,
  });
  
  const [stats, setStats] = useState({
    totalPoints: 0,
    accumulatedSpeed: 0,
  });

  const [error, setError] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let watchId;
    let lastPos = null;

    if (!isRunning) {
      setTelemetry((prev) => ({ ...prev, speed: 0 }));
      return;
    }

    if (!('geolocation' in navigator)) {
      setError('GPS not supported');
      return;
    }

    const options = {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 10000,
    };

    const handleSuccess = (position) => {
      setIsReady(true);
      const { latitude, longitude, speed: gpsSpeed, heading, altitude } = position.coords;

      const currentSpeedKmH = gpsSpeed !== null && gpsSpeed > 0 ? Math.round(gpsSpeed * 3.6) : 0;

      // Update basic distance
      let distAddition = 0;
      if (lastPos) {
        distAddition = calculateDistance(lastPos.latitude, lastPos.longitude, latitude, longitude);
      }
      
      setStats((s) => {
        const newPoints = s.totalPoints + 1;
        const newAccum = s.accumulatedSpeed + currentSpeedKmH;
        
        setTelemetry((t) => ({
          ...t,
          speed: currentSpeedKmH,
          distance: t.distance + (distAddition > 0.001 ? distAddition : 0),
          heading: heading || 0,
          altitude: altitude || 0,
          maxSpeed: Math.max(t.maxSpeed, currentSpeedKmH),
          avgSpeed: Math.round(newAccum / newPoints),
          coords: { lat: latitude, lon: longitude }
        }));

        return { totalPoints: newPoints, accumulatedSpeed: newAccum };
      });

      lastPos = { latitude, longitude };
    };

    watchId = navigator.geolocation.watchPosition(handleSuccess, (err) => setError(err.message), options);
    return () => navigator.geolocation.clearWatch(watchId);
  }, [isRunning]);

  return { ...telemetry, error, isReady };
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}
