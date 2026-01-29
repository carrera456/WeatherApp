function showError(){
    removeAll(contentDiv);
    contentDiv.innerHTML = `<p id="initialMessage">Location not found</p>`
}


//funció per rebre les dades de la API del temps
async function getWeather(city){
    removeAll(contentDiv);
    contentDiv.innerHTML = `<img id="loading" alt="" src="gif/loading.gif"/>`
    try{
	const data =  await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&key=L9VLKRDQAUTV49B8E4PAB5CVQ&contentType=json`);
	const dataFinal = await data.json();
	const weather = {
	    address : dataFinal.address,
	    conditions: dataFinal.currentConditions.conditions,
	    datetime: dataFinal.currentConditions.datetime,
	    humidity: dataFinal.currentConditions.humidity,
	    sunrise: dataFinal.currentConditions.sunrise,
	    sunset: dataFinal.currentConditions.sunset,
	    temperature: dataFinal.currentConditions.temp,
	    windspeed: dataFinal.currentConditions.windspeed,
	    precipitation: dataFinal.currentConditions.precip,
	    precipprob: dataFinal.currentConditions.precipprob
	};
	return weather;
    }
    catch(error){
	removeAll(contentDiv);
	contentDiv.innerHTML = `<p id="initialMessage">Location not found</p>`
	throw(error);
    }
}


//funció per imprimir per pantalla
async function printWeather(promise){
    let data = await promise;
    removeAll(contentDiv);
    contentDiv.innerHTML = `
    <p id="address">${data.address}</p>
    <p id="time">${data.datetime}</p>
    <p id="conditions">${data.conditions}</p>
    <div id="bodyColumns">
    <img id="temperatureImg" alt="tempetarute" src="img/temperature.svg"/>
    <p id="temperature">${data.temperature} ºC</p>
    <img id="precipitationProbImg" alt="precipitationProbImg" src="img/drop.svg"/>
    <p class="precipitationProb">${data.precipprob} %</p>
    <img class="precipitationImg" alt="precipitationImg" src="img/drop.svg"/>
    <p id="precipitation">${data.precipitation} mm</p>
    <img class="sunriseImg" alt="sunriseImg" src="img/sun.svg"/>
    <p id="sunrise">${data.sunrise}</p>
    <img id="sunsetImg" alt="sunset Image" src="img/moon.svg"/>
    <p id="sunset">${data.sunset}</p>
    <img class="windspeedImg" alt="windspeed image" src="img/wind.svg"/>
    <p id="windspeed">${data.windspeed} km/h</p>
    </div>`

}

//funció per esborrar elements fills d'un element
function removeAll(element){
    while (element.firstChild){
	element.removeChild(element.lastChild);
    }
}



const searchInput = document.getElementById("searchValue");
const searchButton = document.getElementById("searchButton");
const contentDiv = document.getElementById("content");



//comença la lògica de l'aplicació
//afegim event per buscar
searchButton.addEventListener("click", (event)=>{
    const weather = getWeather(searchInput.value);
    printWeather(weather);
})


