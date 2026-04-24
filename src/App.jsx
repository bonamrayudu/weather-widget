import { useState, useEffect } from "react";
import "./index.css";

const KEY = "fb52486ee97c4991896111641262404";
function App() {
  const [city, setCity] = useState("");
  const [weatherData, setweather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!city.trim()) {
      setError(null);
      setweather(null);
      return;
    }
    async function getData() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(
          `http://api.weatherapi.com/v1/current.json?key=${KEY}&q=${city}`,
        );
        // if (!res.ok) {
        //   throw new Error(
        //     `not valid city name ${res.status} ${res.statusText}`,
        //   );
        // }
        const data = await res.json();
        // console.log(data);
        if (data.error) {
          setError(data.error.message);
          setweather(data);
          return;
        }
        setweather(data);
      } catch (err) {
        setError(err.message);
        setweather(null);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, [city]);
  return (
    <div className="app">
      <div className="widget-container">
        <div className="weather-card-container">
          <h1 className="app-title">weather weget</h1>
          <div className="search-container">
            <input
              onChange={(e) => setCity(e.target.value)}
              type="text"
              value={city}
              placeholder="Enter city name"
              className="search-input"
            />
          </div>
        </div>
        {loading ? (
          <p>Loading....</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          weatherData && (
            <div className="weather-card">
              <h2>
                {weatherData?.location?.name},{weatherData?.location?.country}
              </h2>
              <img
                src={`https:${weatherData?.current?.condition?.icon}`}
                alt="icon"
                className="weather-icon"
              />
              <p className="temperature">{weatherData?.current?.temp_c}</p>
              <p className="condition">
                {weatherData?.current?.condition.text}
              </p>
              <div className="weather-details">
                <p>Humidity: {weatherData?.current?.humidity}</p>
                <p>Wind: {weatherData?.current?.wind_kph}</p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default App;
