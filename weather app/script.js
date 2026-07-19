// ================================
// Advanced Weather App Script
// OpenWeather API
// ================================

const apiKey = "e4e7bc0234e6975fbb18f9d6f339d6b0";

const cityInput = document.getElementById("city");

// Search on Enter key
cityInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getWeather();
    }
});

// ================================
// Search Weather by City
// ================================
async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city.");
        return;
    }

    showLoading();

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if (data.cod != 200) {
            hideLoading();
            alert(data.message);
            return;
        }

        displayWeather(data);

    } catch (error) {
        hideLoading();
        alert("Unable to fetch weather.");
        console.log(error);
    }
}

// ================================
// Current Location Weather
// ================================
function getLocationWeather() {

    if (!navigator.geolocation) {
        alert("Geolocation is not supported.");
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {

        showLoading();

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {

            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
            );

            const data = await response.json();

            displayWeather(data);

        } catch (error) {

            hideLoading();
            alert("Unable to fetch location weather.");

        }

    });

}

// ================================
// Display Weather
// ================================
function displayWeather(data) {

    hideLoading();

    document.getElementById("cityName").innerHTML = data.name;

    if(document.getElementById("country"))
        document.getElementById("country").innerHTML = data.sys.country;

    document.getElementById("temp").innerHTML =
        Math.round(data.main.temp) + "°C";

    document.getElementById("condition").innerHTML =
        capitalize(data.weather[0].description);

    document.getElementById("humidity").innerHTML =
        data.main.humidity;

    document.getElementById("wind").innerHTML =
        (data.wind.speed * 3.6).toFixed(1);

    if(document.getElementById("pressure"))
        document.getElementById("pressure").innerHTML =
            data.main.pressure + " hPa";

    if(document.getElementById("visibility"))
        document.getElementById("visibility").innerHTML =
            (data.visibility / 1000).toFixed(1) + " km";

    if(document.getElementById("feelsLike"))
        document.getElementById("feelsLike").innerHTML =
            "Feels Like " + Math.round(data.main.feels_like) + "°C";

    if(document.getElementById("direction"))
        document.getElementById("direction").innerHTML =
            getWindDirection(data.wind.deg);

    if(document.getElementById("sunrise"))
        document.getElementById("sunrise").innerHTML =
            convertTime(data.sys.sunrise);

    if(document.getElementById("sunset"))
        document.getElementById("sunset").innerHTML =
            convertTime(data.sys.sunset);

    if(document.getElementById("updated"))
        document.getElementById("updated").innerHTML =
            new Date().toLocaleTimeString();

    if(document.getElementById("date"))
        document.getElementById("date").innerHTML =
            new Date().toDateString();

    // Weather Icon
    const icon = document.getElementById("icon");

    if (icon) {
        icon.src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
    }

    changeBackground(data.weather[0].main);

}

// ================================
// Convert Timestamp
// ================================
function convertTime(time) {

    return new Date(time * 1000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}

// ================================
// Wind Direction
// ================================
function getWindDirection(deg) {

    const directions = [
        "N","NE","E","SE",
        "S","SW","W","NW"
    ];

    return directions[
        Math.round(deg / 45) % 8
    ];

}

// ================================
// Capitalize
// ================================
function capitalize(text) {

    return text
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() +
            word.slice(1))
        .join(" ");

}

// ================================
// Loading
// ================================
function showLoading() {

    document.getElementById("temp").innerHTML = "Loading...";

}

function hideLoading() {

}

// ================================
// Dynamic Background
// ================================
function changeBackground(weather) {

    weather = weather.toLowerCase();

    if (weather.includes("clear")) {

        document.body.style.background =
            "linear-gradient(135deg,#4facfe,#00f2fe)";

    }

    else if (weather.includes("cloud")) {

        document.body.style.background =
            "linear-gradient(135deg,#757F9A,#D7DDE8)";

    }

    else if (weather.includes("rain")) {

        document.body.style.background =
            "linear-gradient(135deg,#2C3E50,#4CA1AF)";

    }

    else if (weather.includes("snow")) {

        document.body.style.background =
            "linear-gradient(135deg,#E6DADA,#274046)";

    }

    else if (weather.includes("thunder")) {

        document.body.style.background =
            "linear-gradient(135deg,#141E30,#243B55)";

    }

    else if (weather.includes("mist") || weather.includes("fog")) {

        document.body.style.background =
            "linear-gradient(135deg,#606c88,#3f4c6b)";

    }

    else {

        document.body.style.background =
            "linear-gradient(135deg,#667eea,#764ba2)";

    }

}