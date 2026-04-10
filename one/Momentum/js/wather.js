const API_KEY = "300d3812fedc66286b36fae699b66c04";

function onGoOk(position) {
  const lat = position.coords.latitude;
  const lng = position.coords.longitude;
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${API_KEY}&units=metric`;
  console.log(url);

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      const city = document.querySelector("#weather span:first-child");
      const temp = document.querySelector("#weather span:nth-child(2)");
      const weather = document.querySelector("#weather span:last-child");
      city.innerText = data.name;
      temp.innerText = data.main.temp;
      weather.innerText = data.weather[0].main;
    });

  console.log(`당신은 현재 위도${lat}, 경도${lng}에 있군요! 밤길 조심하세요!`);
}
function onGoError() {
  alert("can't find your weather!!");
}

navigator.geolocation.getCurrentPosition(onGoOk, onGoError);
