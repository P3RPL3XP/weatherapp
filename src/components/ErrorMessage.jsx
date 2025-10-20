// src/components/ErrorMessage.jsx
import React from 'react';
import { FaSadTear } from 'react-icons/fa'; // Animated sad face icon

const ErrorMessage = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-6">
      <FaSadTear className="text-6xl text-red-500 animate-bounce" /> {/* Animated icon */}
      <p className="text-xl text-red-600 mt-4 text-center">
        Sorry, weather data for this location is currently unavailable.
      </p>
    </div>
  );
};

export default ErrorMessage;