const apiKey = "8ea847f413a15f3febdf590fb95ef093";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

async function getWeather(){

    const city =
    document.getElementById("cityInput").value;

    const weatherDiv =
    document.getElementById("weatherResult");

    try{

        const response =
        await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        weatherDiv.innerHTML = `
        <h2>${data.name}</h2>

        <p>
        Temperature:
        ${data.main.temp} °C
        </p>

        <p>
        Humidity:
        ${data.main.humidity}%
        </p>

        <p>
        Wind Speed:
        ${data.wind.speed} m/s
        </p>

        <p>
        Weather:
        ${data.weather[0].description}
        </p>
        `;

    }

    catch(error){

        weatherDiv.innerHTML =
        `<p>${error.message}</p>`;
    }
}