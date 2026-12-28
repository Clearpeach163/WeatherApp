const apiKey = "7dd2ecbcd813b0018938748919318be7";
var city;




GetLocation();


async function GetLocation() {
   navigator.geolocation.getCurrentPosition(async position => {
       let lat = position.coords.latitude;
       let lon = position.coords.longitude;
      
       const URL = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`;
       const response = await fetch(URL);
       const data = await response.json();
       console.log(data[0].name);
       city = data[0].name;
       GetCurrentWeather(city);


   });
}
function updateUI(temprature, city, temperatures) {
   temprature_UI.innerHTML = temprature + "℃";
   location_UI.innerHTML = city;
   forecast_1_UI.innerHTML = temperatures[0] + "℃";
   forecast_2_UI.innerHTML = temperatures[1] + "℃";
   forecast_3_UI.innerHTML = temperatures[2] + "℃";
   forecast_4_UI.innerHTML = temperatures[3] + "℃";
   forecast_5_UI.innerHTML = temperatures[4] + "℃";   
}
async function GetCurrentWeather(city) {
   const URL_Weather = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;


   const response = await fetch(URL_Weather);
   const data = await response.json();


   console.log(data.main.temp);
   GetForecast(data.main.temp, city);


}
async function GetForecast(temp, city) {
   const URL_forecast = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
   const response = await fetch(URL_forecast);
   const data = await response.json();




   // some complicated filtering for 12:00 PM
       const temperatures = [];


       for (let item of data.list) {
           if (item.dt_txt.includes("12:00:00")) {
               temperatures.push(Math.round(item.main.temp));
           }
       }
       updateUI(temp, city, temperatures)
}

