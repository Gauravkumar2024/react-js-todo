import { useEffect, useState } from "react";
import { weatherFun } from "../api/myapi";
import { Weather_input } from "./Weather_search"
import { LuWind } from "react-icons/lu";

export const Weather = () => {
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");
    const handleSearch = async (city) => {
        try {
            const res = await weatherFun(city)
              if (res?.data?.cod === "404") {
                // OpenWeatherMap returns {cod:"404", message:"city not found"}
                setWeather(null);
                setError("City not found. Please try again.");
                return;
            }
            const data = res.data
            console.log(data);
            setWeather(data)
            setError(""); // clear error if success

        } catch (err) {
            console.log(err);
            setWeather(null);
            setError("Failed to fetch weather. Please try again.");
        }
    };
       useEffect(() => {
            handleSearch("Agra");
        }, []);

    return (
        <section className="container">
            <div className="main">
                <h1>Weather App</h1>
                <div className="weather_section">
                    <div className="weather_form">
                        <Weather_input onSearch={handleSearch} />
                    </div>
                    {/* Error message */}
                    {error && (
                        <div className="error">
                            <h2 style={{ color: "red" }}>404 - Not Found</h2>
                            <p>{error}</p>
                        </div>
                    )}


                    {weather && !error && (
                        <div className="mydata" >
                            <div className="left">
                                <h3>{weather?.main?.temp} °C</h3>
                                <p>{weather?.name}</p>
                                <p className="wind"><span><LuWind size={24} /></span>{(weather?.wind?.speed * 3.6).toFixed(1) + " km/h"}</p>
                            </div>
                            <div className="right">
                                <img
                                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                                    alt={weather.weather[0].description}
                                />
                                <p>{weather?.weather?.[0]?.description}</p>
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </section>
    )
}