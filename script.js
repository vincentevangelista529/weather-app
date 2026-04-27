 function closeDetail() {
  document.getElementById("wResult").style.display = "none";
  document.getElementById("overlay").style.display = "none";
}
document.getElementById("search-btn").addEventListener("click", function() {
  let city = document.getElementById("city-input").value;
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=4c7ab988bdf8667059a4e51146cf6f28`)
    .then(response => response.json())
    .then(data => {
  if(data.cod !== 200) {
    alert(data.message);  // show error
  } else {
    // ✅ everything goes in here
    console.log(data);
    const {name, main, weather, sys} = data;
    
    const result = document.getElementById("wResult");
    result.innerHTML = `
      <button id="close-btn" onclick="closeDetail()">X</button>
      <h2><span>City:</span> ${name}</h2>
      <p><span>Country: </span> ${sys.country}</p>
      <p><span>Temperature:</span> ${main.temp}°C</p>
      <p><span>Weather: </span> ${weather[0].main}</p>
      <img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png">
      <p><span>Weather Desc:</span> ${weather[0].description}</p>
      <p><span>Humidity:</span> ${main.humidity}%</p>
      <p><span>Min. Temp: </span> ${main.temp_min}°C</p>
      <p><span>Max. Temp: </span> ${main.temp_max}°C</p>

    `;
    document.getElementById("overlay").style.display = "block";
    wResult.style.display = "block";
  }
})
})