
import "./index.css";
import { useState , useEffect } from "react";
const App = () => {
  const [city , setCity] = useState ("Lahore")
  const [weather, setWeather] = useState(null);
  const [error , setError] = useState (null);
  
    const fetchWeather = async () => {
      try{
        const responce = await fetch (`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=310128b07c1c3e3e09cf0e8ea35d47cf`);
        if (!responce.ok) {
      throw new Error("City not found");
    }
        const data = await responce.json();
        
        setWeather(data);
        setError (null);
        console.log  ("data" ,data);
      }
      catch (error) {
        console.error ("Error fetching weather data :", error)
        setError (error.message);
      }
    };
   
  
  useEffect(() => {
    fetchWeather();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
     fetchWeather();
 
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
        
        {/* Title */}
        <h1 className="text-2xl font-bold text-center mb-6">
          🌤 Weather App
        </h1>

        {/* Search Bar */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter city name"
            className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
         value={city} onChange={(e) => setCity(e.target.value)} />
          <button className="bg-purple-600 text-white px-5 rounded-lg hover:bg-purple-700 transition"
          onClick={(e)=>handleSubmit(e)}>
            Search
          </button>
        
         
        </div>
          {error && (
        <p className="text-red-600 text-center mb-4">
    {error}
  </p>
)}

        {/* Weather Card */}
        <div className="text-center">
          <h2 className="text-xl font-semibold">
            {weather?.name}, {weather?.sys?.country}
          </h2>

          <img
            src="https://openweathermap.org/img/wn/10d@2x.png"
            alt="weather"
            className="mx-auto"
          />

          <p className="text-4xl font-bold">
            {Math.round(weather?.main?.temp)}°C
          </p>

          <p className="text-gray-600 capitalize">
            {weather?.weather?.[0]?.description}
          </p>

          {/* Extra Info */}
          <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
            
            <div className="bg-gray-100 rounded-lg p-3">
              💧 Humidity
              <p className="font-semibold">{weather?.main?.humidity}%</p>
            </div>

            <div className="bg-gray-100 rounded-lg p-3">
              💨 Wind
              <p className="font-semibold">{weather?.wind?.speed} m/s</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default App;
