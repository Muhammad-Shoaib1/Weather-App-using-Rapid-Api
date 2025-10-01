const SubmitBtn = document.getElementById("SubmitBtn")
const searchinput = document.getElementById("searchinput")

const city = document.getElementById("city");

const CTemp = document.getElementById("CTemp");
const feelsLike = document.getElementById("feelsLike");
const WCondition = document.getElementById("WCondition");
const LastUpdated = document.getElementById("LastUpdated");

const WiSpeed = document.getElementById("WiSpeed");
const WiDirection = document.getElementById("WiDirection");
const Humidity = document.getElementById("Humidity");
const Pressure = document.getElementById("Pressure");

const Precipitation = document.getElementById("Precipitation");
const Visibility = document.getElementById("Visibility");
const CloudCover = document.getElementById("CloudCover");
const UVIndex = document.getElementById("UVIndex");

const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': 'e796242289mshb163b2d882ea2ccp1b59d5jsn6fc8271ef6ee',
    'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
  }
};

function fetchWeather(cityName) {
  fetch(`https://weatherapi-com.p.rapidapi.com/current.json?q=${cityName}`, options)
  .then(response => response.json())
  .then((response) => {
    city.innerHTML = response.location.name;
    CTemp.innerText = response.current.temp_c;
    feelsLike.innerText = response.current.feelslike_c;
    WCondition.innerText = response.current.condition.text;
    LastUpdated.innerText = response.current.last_updated;
    WiSpeed.innerText = response.current.wind_kph;
    WiDirection.innerText = response.current.wind_dir;
    Humidity.innerText = response.current.humidity + "%";
    Pressure.innerText = response.current.pressure_mb + " mb";
    Precipitation.innerText = response.current.precip_mm;
    Visibility.innerText = response.current.vis_km;
    CloudCover.innerText = response.current.cloud + "%";
    UVIndex.innerText = response.current.uv;

    console.log(response)
  })
  .catch(err => console.error(err))
}
fetchWeather("Peshawar")

SubmitBtn.addEventListener("click", (event) => {
  event.preventDefault();
  const searchedCity = searchinput.value.trim();
  if (searchedCity) {
    fetchWeather(searchedCity);
  }
});
