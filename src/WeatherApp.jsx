import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'
export default function WeatherApp(){
    const[ weatherInfo , setweatherInfo] = useState({
        city : "Delhi",
        icon : "" ,
        localTime : "2025-08-03",
        temp : 27.2,
        humidity : 91,
        text : "Light rain shower",
        windKph : 16.9
    });

    let updateInfo = (newinfo) => {
        setweatherInfo(newinfo);
    }
    return(
        <div>
        <h2>Weather App by delta </h2>
        < SearchBox updateInfo = {updateInfo} />
      <  InfoBox info={weatherInfo}/>
        </div>

    )
}