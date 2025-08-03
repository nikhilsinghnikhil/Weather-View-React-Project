import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    let [city , setcity] = useState("");
    let [error , seterror] = useState(false);

    const API_URL = "https://api.weatherapi.com/v1/current.json";
    const API_KEY = "c4b131645056475cbc445615250308"
    
    //console.log(API_URL);
    let getWeatherInfo = async(updateInfo) => {
        try{

            let response = await fetch(`${API_URL}?key=${API_KEY}&q=${city}`);
            let jsonResponse = await response.json();
            console.log(jsonResponse);
            let result = {
                city : city,
                temp : jsonResponse.current.temp_c,
                windKph : jsonResponse.current.wind_kph,
                localTime : jsonResponse.location.localtime, 
                cloud : jsonResponse.current.cloud,
                icon :  jsonResponse.current.condition.icon,
                text :  jsonResponse.current.condition.text,
                humidity : jsonResponse.current.humidity,
            };
            console.log(result);
            return result;
        } catch(err){
           throw err;
        }
    };


    let handleChange = (evt) => {
        setcity(evt.target.value);
    };

    let handleSubmit = async (evt) => {
        try{
            evt.preventDefault();
            // isse hamara city name console par save hoga.
            console.log(city);
            setcity("");
           let info = await getWeatherInfo();
            //jab bhi submit kare to getWeaterInfo call ho jaye.
            updateInfo(info);
        }
        catch(err){
             seterror(true);
        }
    };
    return(
        <div>
          <form onSubmit={handleSubmit}> 
                 <TextField id="city" label="Search By city" variant="outlined" required value={city} onChange={handleChange}/> <br /><br />
                 <Button variant="contained" type='submit'>Search</Button>
                 {error && <p style={{color:"red"}}>No such place exists</p>}
          </form>
        </div>
    );
}