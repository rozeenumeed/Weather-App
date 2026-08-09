let temp = document.querySelector("h1");
let card = document.querySelector(".card");
let city = document.querySelector("h2");
let searchTnput = document.querySelector("#searchInput");
let searchBtn = document.querySelector(".searchBtn");
let locationBtn = document.querySelector(".location");
let Weather = document.querySelector(".wea");
let windSpeed = document.querySelector(".windSpeed");
let date = document.querySelector(".date");

date.textContent = new Date().toLocaleString();

const apiKey = "dac60f55a15f6af3e376bbb687183141";

let history =
JSON.parse(localStorage.getItem("savedhistory")) || [];

/* =========================
   LOAD SAVED DATA
========================= */

let savedWeather = localStorage.getItem("Weather");
let savedwindSpeed = localStorage.getItem("windSpeed");
let savedtemp = localStorage.getItem("temp");
let savedCity = localStorage.getItem("city");

if (
    savedWeather &&
    savedwindSpeed &&
    savedtemp &&
    savedCity
) {
    city.textContent = savedCity;
    Weather.textContent = savedWeather;
    windSpeed.textContent = `${savedwindSpeed} km/hr`;
    temp.textContent = `${savedtemp}°C`;
}

/* =========================
   FUNCTIONS
========================= */

function setBackground(condition) {

    condition = condition.toLowerCase();

    if (condition === "clear") {
        card.style.backgroundImage =
        "url('https://images.pexels.com/photos/125457/pexels-photo-125457.jpeg')";
    }

    else if (condition === "clouds") {
        card.style.backgroundImage =
        "url('https://images.pexels.com/photos/531756/pexels-photo-531756.jpeg')";
    }

    else if (condition === "rain") {
        card.style.backgroundImage =
        "url('https://images.pexels.com/photos/110874/pexels-photo-110874.jpeg')";
    }

    else if (condition === "drizzle") {
        card.style.backgroundImage =
        "url('https://images.pexels.com/photos/459451/pexels-photo-459451.jpeg')";
    }

    else if (condition === "thunderstorm") {
        card.style.backgroundImage =
        "url('https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg')";
    }

    else if (condition === "snow") {
        card.style.backgroundImage =
        "url('https://images.pexels.com/photos/688660/pexels-photo-688660.jpeg')";
    }

    else if (
        condition === "mist" ||
        condition === "fog"
    ) {
        card.style.backgroundImage =
        "url('https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg')";
    }

    else if (condition === "haze") {
        card.style.backgroundImage =
        "url('https://images.pexels.com/photos/3560044/pexels-photo-3560044.jpeg')";
    }

    else {
        card.style.backgroundImage =
        "url('https://images.pexels.com/photos/531756/pexels-photo-531756.jpeg')";
    }
}

function updateUI(data) {

    city.textContent = data.name;
    Weather.textContent = data.weather[0].main;
    windSpeed.textContent =
    `${data.wind.speed} km/hr`;

    temp.textContent =
    `${Math.round(data.main.temp)}°C`;

    date.textContent =
    new Date().toLocaleString();
}

function saveWeather(data) {

    localStorage.setItem(
        "city",
        data.name
    );

    localStorage.setItem(
        "Weather",
        data.weather[0].main
    );

    localStorage.setItem(
        "windSpeed",
        data.wind.speed
    );

    localStorage.setItem(
        "temp",
        data.main.temp
    );
}

function getWeatherByCity(cityName) {

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    fetch(url)

    .then(function(response) {
        return response.json();
    })

    .then(function(data) {

        if (data.cod == "404") {

            city.textContent = "";
            Weather.textContent = "";
            windSpeed.textContent = "";
            temp.textContent = "";

            localStorage.removeItem("Weather");
            localStorage.removeItem("windSpeed");
            localStorage.removeItem("temp");
            localStorage.removeItem("city");

            alert("City not found");
            return;
        }

        setBackground(
            data.weather[0].main
        );

        updateUI(data);

        saveWeather(data);

    })

    .catch(function() {
        alert("Something went wrong");
    });

}

/* =========================
   SEARCH BUTTON
========================= */

searchBtn.addEventListener(
"click",
function() {

    let cityName =
    searchTnput.value.trim();

    if (cityName === "") {
        alert("Enter city name first");
        return;
    }

    if (!history.includes(cityName)) {

        history.push(cityName);

        localStorage.setItem(
            "savedhistory",
            JSON.stringify(history)
        );
    }

    getWeatherByCity(cityName);

});

/* =========================
   ENTER KEY SEARCH
========================= */

searchTnput.addEventListener(
"keydown",
function(e){

    if(e.key === "Enter"){
        searchBtn.click();
    }

});

/* =========================
   LOCATION WEATHER
========================= */

locationBtn.addEventListener(
"click",
function () {

    navigator.geolocation.getCurrentPosition(

        function(position) {

            let lat =
            position.coords.latitude;

            let lon =
            position.coords.longitude;

            let url =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

            fetch(url)

            .then(function(response){
                return response.json();
            })

            .then(function(data){

                setBackground(
                    data.weather[0].main
                );

                updateUI(data);

                saveWeather(data);

                searchTnput.value =
                data.name;

            })

            .catch(function(){

                alert(
                    "Unable to fetch weather"
                );

            });

        },

        function(){

            alert(
                "Location access denied"
            );

        }

    );

});