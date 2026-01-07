import { useState } from 'react'

import './App.css'

function App() {
  const [weather, setWeather] = useState(null)
  const [city, setCity] = useState(""); 
  const getWeather=async()=>{
    const res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8f0104dc7f0838b8bec4f135ad0f266a&units=metric`)
    const data = await res.json();
    setWeather(data);
   // user yahan type karega

    

  }

  return (
    <>
    <input type="text"
    value={city}
    onChange={(e)=> setCity(e.target.value)}
    placeholder='enter city name'
    />
    <button onClick={getWeather}>Get Weather</button>

{weather && weather.main && (
  <div style={{ marginTop: "20px" }}>
    <h2>{weather.name}</h2>
    <p>Temperature: {weather.main.temp}°C</p>
    <p>Condition: {weather.weather[0].description}</p>
  </div>
)}


  

    </>
  )
}

export default App
