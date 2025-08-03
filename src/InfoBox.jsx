import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ThunderstormOutlinedIcon from '@mui/icons-material/ThunderstormOutlined';


export default function InfoBox({info}){


    const HOT_URL = "https://www.redcross.org.au/globalassets/cms/image-gallery/emergency-services/heatwaves-and-hot-weather.jpg";
    const Winter_URL = "https://www.aljazeera.com/wp-content/uploads/2017/12/59e7e982bca94ecea6183eee85c642e9_8.jpeg?resize=1170%2C780&quality=80";
    const Rain_URL = "https://plus.unsplash.com/premium_photo-1673278171570-18af2a6ece31?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xvdWR5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";



    return (
        <div className="InfoBox">
            <h3>Weather Info</h3>
             <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80 ? Rain_URL  : 
            (info.temp>15) ? HOT_URL :
             Winter_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {info.city}{
            info.humidity>80 ? <CloudIcon/>  : 
            (info.temp>15) ? <WbSunnyIcon/> :
             <ThunderstormOutlinedIcon/>
         }
        </Typography>
         <Typography variant="body2" color="text.secondary" component="span">
            <p>City: {info.city}</p>
            <p>Temperature: {info.temp} &deg;C</p>
            <p>Humidity: {info.humidity}</p>

            <p>Wind Speed: {info.windKph} kph</p>
            <p>Time: {info.localTime}</p>
            <p>Condition: {info.text}</p>
          </Typography>
      </CardContent>
    </Card>
        </div>
    );
}