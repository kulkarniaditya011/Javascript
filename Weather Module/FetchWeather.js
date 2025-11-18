async function fetchData(city, countryCode){
    try{
        let data= await fetch(`https://history.openweathermap.org/data/2.5/history/city?q=${city},${countryCode}&appid=64dac9b1647d7174e0dd334316453d45`)
        if(!data.ok){
            throw new Error(`Error fetching weather data for ${city}: ${data.statusText}`);
        }
        let weatherData= await data.json();
        return weatherData;
    }catch(error){
        console.error("Fetch error: ", error);
    }
}

function displayWeather(weatherData){
    if(!weatherData){
        console.log("No weather data to display.");
        return;
    }
    console.log(`City: ${weatherData.name}`);
    console.log(`Temperature: ${weatherData.temperature} °C`)
}

async function main(){
    let data= await fetchData("Pune", "IN");
    displayWeather(data);
}
main();