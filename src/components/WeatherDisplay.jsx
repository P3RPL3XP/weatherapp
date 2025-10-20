// src/components/WeatherDisplay.jsx
import React from 'react';
import {
  WiThermometer,
  WiHumidity,
  WiStrongWind,
  WiBarometer,
  WiRain,
  WiDaySunny,
  WiCloudy,
} from 'react-icons/wi';
import WeatherItem from './WeatherItem';

const WeatherDisplay = ({ data }) => {
  return (
    <div className="flex flex-col justify-center items-center bg-white/50 backdrop-blur-md py-6 my-3 w-11/12 md:w-1/2 mx-auto rounded-lg glass-container shadow-lg">
      <h1 className="text-2xl font-bold mb-4 hover:text-white">Weather in {data.location?.name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full px-4">
        {/* Left Column */}
        <div className="space-y-2">
          <WeatherItem
            icon={<WiThermometer className="text-2xl mr-2 text-blue-500" />}
            label="Temperature"
            value={`${data.current.temperature}°C`}
            color="blue"
          />
          <WeatherItem
            icon={<WiDaySunny className="text-2xl mr-2 text-yellow-500" />}
            label="Weather"
            value={data.current.weather_descriptions[0]}
            color="yellow"
          />
          <WeatherItem
            icon={<WiHumidity className="text-2xl mr-2 text-green-500" />}
            label="Humidity"
            value={`${data.current.humidity}%`}
            color="green"
          />
          <WeatherItem
            icon={<WiStrongWind className="text-2xl mr-2 text-red-500" />}
            label="Wind Speed"
            value={`${data.current.wind_speed} km/h`}
            color="red"
          />
        </div>

        {/* Right Column */}
        <div className="space-y-2">
          <WeatherItem
            icon={<WiBarometer className="text-2xl mr-2 text-purple-500" />}
            label="Pressure"
            value={`${data.current.pressure} hPa`}
            color="purple"
          />
          <WeatherItem
            icon={<WiRain className="text-2xl mr-2 text-indigo-500" />}
            label="Precipitation"
            value={`${data.current.precip} mm`}
            color="indigo"
          />
          <WeatherItem
            icon={<WiCloudy className="text-2xl mr-2 text-pink-500" />}
            label="Visibility"
            value={`${data.current.visibility} km`}
            color="pink"
          />
          <WeatherItem
            icon={<WiThermometer className="text-2xl mr-2 text-teal-500" />}
            label="Feels Like"
            value={`${data.current.feelslike}°C`}
            color="teal"
          />
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;