import "./Main.css";
import Rain from "./icons8-rain-48.png";
import Humidity from "./icons8-humidity-100.png";
import Wind from "./icons8-wind-100.png";
const apiKey = "8c5de76f0081698277c7cf0e884f886d";
const apiUrl = " https://api.openweathermap.org/data/2.5/weather? units=metric&q=";
const searchBox = document.querySelector(".search input").value;
// const weatherIcon = document.querySelector(".weather-icon");
function Main(){
        async function checkWeather(city) {
            const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

            if(response.status === 404){
                document.querySelector(".error").style.display = "block";
                document.querySelector(".weather").style.display = "none";
            }else{
                var data = await response.json();
                document.querySelector(".city").innerHTML = data.name;
                document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "c";
                document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
                document.querySelector(".wind").innerHTML = data.wind.speed + " km";
                // if(data.weather[0].main == "Clouds"){
                //     weatherIcon.src = {Cloud};
                // }else if(data.weather[0].main == "Clear"){
                //     weatherIcon.src = {Clear}
                // }else if(data.weather[0].main == "Rain"){
                //     weatherIcon.src = {Rain};
                // }else if(data.weather[0].main == "Drizzle"){
                //     weatherIcon.src = {Drizzle}
                // }else if(data.weather[0].main == "Mist"){
                //     weatherIcon.src = {Mist};
                // }

                document.querySelector(".weather").style.display = "block";
                document.querySelector(".error").style.display = "none";
            }
        }
        function searchBtn(){
            checkWeather(searchBox);
        }

    return(
        <div id="main">
            <div className="search">
                <input type="text" placeholder="Enter city name" spellCheck="false"  />
                <button onClick={searchBtn}><i class="fa-solid fa-magnifying-glass"></i></button>
            </div>
            <div className="error">
                <p>Invalid city name</p>
            </div>
            <div className="weather">
                <img src={Rain} alt="" className="weather-icon" />
                <h1 className="temp">22deg</h1>
                <h2 className="city">New York</h2>
                <div className="details">
                    <div className="col">
                        <img src={Humidity} alt="" />
                        <div>
                            <p className="humidity">
                                50%
                            </p>
                            <p>Humidity</p>
                        </div>
                    </div>
                    <div className="col">
                        <img src={Wind} alt="" />
                        <div>
                            <p className="wind">
                                15 km/hr
                            </p>
                            <p>Wind Speed</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Main;