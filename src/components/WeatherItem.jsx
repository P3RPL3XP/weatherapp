// src/components/WeatherItem.jsx
import React from 'react';

const WeatherItem = ({ icon, label, value, color }) => {
  return (
    <div className={`flex items-center p-3 rounded-lg hover:bg-${color}-100/50 transition-colors hover:shadow-lg`}>
      {icon}
      <p className="text-lg">
        <span className="font-semibold">{label}:</span> {value}
      </p>
    </div>
  );
};

export default WeatherItem;