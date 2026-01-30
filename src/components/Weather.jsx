import React, { useEffect,useRef, useState } from 'react'
import './Weather.css'
import search_icon from '../assets/searchicon.png'
import clear_icon from '../assets/clear.png'
import cloud_icon from '../assets/cloud.png'
import hot_icon from '../assets/hot.png'
import humidity_icon from '../assets/humidity.png'
import rainy_icon from '../assets/rainy.png'
import snow_icon from '../assets/snow.png'
import wind_icon from '../assets/wind.png'

const Weather = () => {
    const inputRef = useRef()
    const [weatherData,setweatherData] = useState(false);

    const allicons = {
      "01d" : clear_icon,
      "02n" : clear_icon,
      "02d" : cloud_icon,
      "02n" : cloud_icon,
      "03d" : cloud_icon,
      "03n" : cloud_icon,
      "04d" : hot_icon,
      "04n" : hot_icon,
      "09d" : rainy_icon,
      "09n" : rainy_icon,
      "10d" : rainy_icon,
      "10n" : rainy_icon,
      "13d" : snow_icon,
      "13n" : snow_icon
    }

      const search = async (city)=>{
        if(city === ""){
          alert("enter city name");
          return;
        }

        try {
          const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=6abc0c2dfbea28e6fe4a647f5c0e1a92`
        

          const response = await fetch(url);
          const data = await response.json();

          if(!response.ok){
            alert(data.message);
            return;
          }

          console.log(data);
          const icon = allicons[data.weather[0].icon] || clear_icon;
          setweatherData({
            humidity : data.main.humidity,
            windSpeed : data.wind.speed,
            temperature : Math.floor(data.main.temp),
            location : data.name,
            icon : icon
          })
          
        } catch (error) {
          
        }
      }

      useEffect(()=>{
        search("New York ")
      },[])

  return (
    <div className='weather'>
      <div className='search-bar'>
        <input ref={inputRef} type='text' placeholder='search'></input>
        <img src={search_icon} alt='' onClick={()=>search(inputRef.current.value)} ></img>
      </div>
      <img src={weatherData.icon} alt="" className='weather-icon'/>
      <p className='temperature'>{weatherData.temperature}c</p>*
      <p className='location'>{weatherData.location}</p>
      <div className="wether-data">
        <div className="col">
          <img src={humidity_icon} alt="" height='40px' />
          <div>
            <p>{weatherData.humidity} %</p>
            <span>humidity</span>
          </div>
        </div>
        <div className="col">
          <img src={wind_icon} alt="" height='40px' />
          <div>
            <p>{weatherData.windSpeed} km/h</p>
            <span>wind speed</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Weather
