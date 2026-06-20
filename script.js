function getWeather(){

    let city = document.getElementById("city").value;

    if(city == "") return;

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
    .then(r => r.json())
    .then(d => {

        if(!d.results) return;

        let {latitude, longitude} = d.results[0];

        return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);

    })
    .then(r => r.json())
    .then(d => {

        let w = d.current_weather;

        document.getElementById("result").innerHTML =
        `
            <h3>${w.temperature}°C</h3>
            <p>Wind: ${w.windspeed} km/h</p>
        `;

        setBg(w.weathercode);

    });

}
function setBg(code){

    document.body.className = "";

    if(code == 0) document.body.classList.add("sun");
    else if(code <= 3) document.body.classList.add("cloud");
    else document.body.classList.add("rain");
}