import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import ErrorMessage from './components/ErrorMessage';
import LoadingAnimation from './components/LoadingAnimation'; // Import the new component
import './App.css';

function App() {
  const [data, setData] = useState({});
  const [location, setLocation] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true); // State for loading animation

  const API_KEY = "6156b2f11468e382a602d4703fe2c3d7";

  // Simulate loading for 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const fetchWeather = () => {
    const url = `http://api.weatherstack.com/current?access_key=${API_KEY}&query=${location}`;
    axios
      .get(url)
      .then((res) => {
        if (res.data.current && res.data.location) {
          setData(res.data); // Update the state with the API response
          setError(false); // No error
        } else {
          setError(true); // Invalid data
          setData({}); // Reset data
        }
      })
      .catch((err) => {
        console.error("Error fetching weather data:", err);
        setError(true); // API error
        setData({}); // Reset data
      })
      .finally(() => {
        setLocation(""); // Clear the input field after fetching data
      });
  };

  const onKeyHandler = (e) => {
    if (e.key === "Enter") {
      fetchWeather();
    }
  };

  const onClickHandler = () => {
    fetchWeather();
  };

  return (
    <>
      {loading ? (
        <LoadingAnimation /> // Show loading animation for 5 seconds
      ) : (
        <>
          <Header />
          <SearchBar
            location={location}
            setLocation={setLocation}
            onKeyHandler={onKeyHandler}
            onClickHandler={onClickHandler}
          />
          {error ? (
            <ErrorMessage /> // Show error message if there's an error
          ) : (
            data.current && <WeatherDisplay data={data} /> // Show weather data
          )}
        </>
      )}
    </>
  );
}

export default App;