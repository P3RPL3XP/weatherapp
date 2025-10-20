// src/components/Header.jsx
import React from 'react';

const Header = () => {
  return (
    <div className="text-center py-6 bg-gradient-to-r from-yellow-400 to-pink-600 shadow-lg">
      <h1 className="text-4xl font-bold text-white mb-2 animate-pulse">
        Weatherly
      </h1>
      <p className="text-lg text-white/80">
        Your go-to app for real-time weather updates
      </p>
    </div>
  );
};

export default Header;