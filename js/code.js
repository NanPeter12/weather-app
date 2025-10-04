// ================== Hamburger Menu ==================
const menuBtn = document.querySelector(".menu-btn");
const sidebar = document.querySelector(".sidebar");
const closeBtn = document.querySelector(".sidebar .close-btn");

menuBtn.addEventListener("click", () => {
    sidebar.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
});

// ================== Weather App ==================
const search = document.getElementById("search");
const apiKey = "f3e85c401c4d47e89eb134813250307";
const currentApi = `https://api.weatherapi.com/v1/current.json`;
const forecastApi = `https://api.weatherapi.com/v1/forecast.json`;

// by default get fefualt system when the page loaded
window.addEventListener("load", () => {
    const defaultCity = "Cairo";
    search.value = defaultCity;
    getCurrentWeather(defaultCity);
    getNextTwoDays(defaultCity);
});

//search
search.addEventListener("keyup", () => {
    const city = search.value.trim();
    if (city.length >= 3) {
        getCurrentWeather(city);
        getNextTwoDays(city);
    }
});

// data for today
async function getCurrentWeather(city) {
    try {
        const res = await fetch(`${currentApi}?key=${apiKey}&q=${city}`);
        const data = await res.json();
        displayCurrentWeather(data);
    } catch (err) {
        console.log("Error:", err);
    }
}

// display for today
function displayCurrentWeather(data) {
    const date = new Date(data.location.localtime);
    document.getElementById("city").textContent = data.location.name;
    document.getElementById("day").textContent = date.toLocaleDateString("en-US", { weekday: "long" });
    document.getElementById("date").textContent = date.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
    document.getElementById("temp").textContent = `${data.current.temp_c}°C`;
    document.getElementById("icon").innerHTML = `<img src="https:${data.current.condition.icon}" alt="icon">`;
    document.getElementById("description").textContent = data.current.condition.text;
    document.getElementById("icons").innerHTML = `💨 ${data.current.wind_kph} km/h<br>💧 ${data.current.humidity}%`;
}

// next 2 days data
async function getNextTwoDays(city) {
    try {
        const res = await fetch(`${forecastApi}?key=${apiKey}&q=${city}&days=3`);
        const data = await res.json();
        displayNextTwoDays(data);
        console.log("data", data)
    } catch (err) {
        console.log("Error:", err);
    }
}

//display for next 2 days 
function displayNextTwoDays(data) {
    //second day
    const secondDay = data.forecast.forecastday[1];
    const date2 = new Date(secondDay.date);
    document.getElementById("secondDay").textContent = date2.toLocaleDateString("en-US", { weekday: "long" });
    document.getElementById("seconddayTemp").textContent = `${secondDay.day.avgtemp_c}°C`;
    document.getElementById("seconddayIcon").innerHTML = `<img src="https:${secondDay.day.condition.icon}" alt="icon">`;
    document.getElementById("seconddayDescription").textContent = secondDay.day.condition.text;
    
    //third day 
    const thirdDay = data.forecast.forecastday[2];
    const date3 = new Date(thirdDay.date);
    document.getElementById("thirdDay").textContent = date3.toLocaleDateString("en-US", { weekday: "long" });
    document.getElementById("thirdDayTemp").textContent = `${thirdDay.day.avgtemp_c}°C`;
    document.getElementById("thirdDayIcon").innerHTML = `<img src="https:${thirdDay.day.condition.icon}" alt="icon">`;
    document.getElementById("thirdDayDescription").textContent = thirdDay.day.condition.text;
}

