import React, { useEffect, useState } from 'react';
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiLightning } from 'react-icons/wi'; // Weather icons

const LoadingAnimation = () => {
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    // Hide the loading animation after 5 seconds
    const timer = setTimeout(() => {
      setShowLoading(false);
    }, 5000);

    // Cleanup the timer
    return () => clearTimeout(timer);
  }, []);

  if (!showLoading) return null; // Don't render anything after 5 seconds

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="flex space-x-4">
        {/* Sun icon falling from top with a delay */}
        <WiDaySunny className="text-6xl text-yellow-400 animate-fall-from-top delay-1" />

        {/* Cloud icon rising from bottom with a delay */}
        <WiCloud className="text-6xl text-gray-300 animate-rise-from-bottom delay-2" />

        {/* Rain icon sliding from left with a delay */}
        <WiRain className="text-6xl text-blue-400 animate-slide-from-left delay-3" />

        {/* Snow icon sliding from right with a delay */}
        <WiSnow className="text-6xl text-white animate-slide-from-right delay-4" />

        {/* Lightning icon falling from top with a delay */}
        <WiLightning className="text-6xl text-yellow-500 animate-fall-from-top delay-1" />
      </div>
      <p className="mt-4 text-xl text-white font-semibold animate-bounce">
        Loading weather data...
      </p>
    </div>
  );
};

export default LoadingAnimation;