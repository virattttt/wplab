
+

fetch("https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&current_weather=true")

    .then(response => response.json())

    .then(data => {

        console.log("Weather Data:");
        console.log("Temperature:", data.current_weather.temperature + "°C");
        console.log("Wind Speed:", data.current_weather.windspeed + " km/h");

    })

    .catch(error => {
        console.log("Error:", error);
    });


