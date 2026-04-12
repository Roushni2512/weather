import React, { useState } from "react";
import axios from "axios";
import apiKeys from "./apiKeys";
import ReactAnimatedWeather from "react-animated-weather";

function Forcast(props) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [searchWeather, setSearchWeather] = useState({});

  const search = (city) => {
    if (city) {
      axios
        .get(
          `${apiKeys.base}weather?q=${city}&units=metric&appid=${apiKeys.key}`
        )
        .then((response) => {
          setSearchWeather(response.data);
          setQuery("");
          setError("");
        })
        .catch(function (error) {
          console.log(error);
          setSearchWeather({});
          setQuery("");
          setError({ message: "Not Found", query: query });
        });
    }
  };

  const defaults = {
    color: "white",
    size: 112,
    animate: true,
  };

  // Determine which data to display (searched or live location)
  const displayData = Object.keys(searchWeather).length > 0 ? searchWeather : null;

  return (
    <div className="forecast">
      <div className="forecast-icon">
        <ReactAnimatedWeather
          icon={props.icon}
          color={defaults.color}
          size={defaults.size}
          animate={defaults.animate}
        />
      </div>
      <div className="today-weather">
        <h3>{props.weather}</h3>
        <div className="search-box">
          <input
            type="text"
            className="search-bar"
            placeholder="Search any city"
            onChange={(e) => setQuery(e.target.value)}
            value={query}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                search(query);
              }
            }}
          />
          <div className="img-box">
            <img
              src="https://images.avishkaar.cc/workflow/newhp/search-white.png"
              onClick={() => search(query)}
              alt="search"
            />
          </div>
        </div>
        <ul>
          {displayData ? (
            <div>
              <li className="cityHead">
                <p>
                  {displayData.name}, {displayData.sys.country}
                </p>
              </li>
              <li>
                Temperature{" "}
                <span className="temp">
                  {Math.round(displayData.main.temp)}°C ({displayData.weather[0].main})
                </span>
              </li>
              <li>
                Humidity{" "}
                <span className="temp">
                  {Math.round(displayData.main.humidity)}%
                </span>
              </li>
              <li>
                Visibility{" "}
                <span className="temp">
                  {Math.round(displayData.visibility / 1000)} mi
                </span>
              </li>
              <li>
                Wind Speed{" "}
                <span className="temp">
                  {Math.round(displayData.wind.speed)} Km/h
                </span>
              </li>
            </div>
          ) : (
            <div>
              <li className="cityHead">
                <p>
                  {props.city}, {props.country}
                </p>
              </li>
              <li>
                Temperature{" "}
                <span className="temp">
                  {props.temperature}°C ({props.weather})
                </span>
              </li>
              <li>
                Humidity{" "}
                <span className="temp">
                  {props.humidity}%
                </span>
              </li>
              <li>
                Visibility{" "}
                <span className="temp">
                  {props.visibility} mi
                </span>
              </li>
              <li>
                Wind Speed{" "}
                <span className="temp">
                  {props.windSpeed} Km/h
                </span>
              </li>
            </div>
          )}
          {error.message && (
            <li style={{ color: "red" }}>
              {error.query} {error.message}
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default Forcast;
