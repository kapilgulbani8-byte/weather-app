// const url = 'https://foreca-weather.p.rapidapi.com/forecast/15minutely/102643743?alt=0&tempunit=C&windunit=MS&tz=Europe%2FLondon&periods=8&dataset=full';
// const options = {
// 	method: 'GET',
// 	headers: {
// 		'x-rapidapi-key': 'ad13f10565msh0e73595ec381551p1af189jsn4ae78965860b',
// 		'x-rapidapi-host': 'foreca-weather.p.rapidapi.com',
// 		'Content-Type': 'application/json'
// 	}
// };

// try {
// 	const response = await fetch(url, options);
// 	const result = await response.text();
// 	console.log(result);
// } catch (error) {
// 	console.error(error);
// }

// 

const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': 'ad13f10565msh0e73595ec381551p1af189jsn4ae78965860b',
        'x-rapidapi-host': 'foreca-weather.p.rapidapi.com'
    }
};

const cities = [
    { name: 'shanghai', id: '101796236' },
    { name: 'boston', id: '104930956' },
    { name: 'lucknow', id: '101261443' }
];

const updateOtherCities = () => {
    cities.forEach(city => {
        const url = `https://foreca-weather.p.rapidapi.com/forecast/15minutely/${city.id}`;
        
        fetch(url, options)
            .then(res => res.json())
            .then(data => {
                if (data && data.forecast && data.forecast.length > 0) {
                    const current = data.forecast[0];
                    
                    document.getElementById(`${city.name}_temp`).innerHTML = current.temperature + "°C";
                    document.getElementById(`${city.name}_feels`).innerHTML = current.feelsLikeTemp + "°C";
                    
                    let hValue = current.relHum || current.humidity || current.precipProb || "--";
                    document.getElementById(`${city.name}_Humidity`).innerHTML = hValue + "%";
                    document.getElementById(`${city.name}_wind`).innerHTML = current.windSpeed + " m/s";
                    
                    let uv = current.uvIndex !== undefined ? current.uvIndex : (current.precipProb !== undefined ? current.precipProb : "--");
                    document.getElementById(`${city.name}_uv`).innerHTML = uv;
                }
            })
            .catch(err => console.error(err));
    });
};

updateOtherCities();

const getWeather = (cityQuery) => {
    fetch(`https://foreca-weather.p.rapidapi.com/location/search/${cityQuery}`, options)
        .then(res => res.json())
        .then(response => {
            if (response.locations && response.locations.length > 0) {
                const cityData = response.locations[0];
                const cityId = cityData.id;
                const cityName = cityData.name;

                fetch(`https://foreca-weather.p.rapidapi.com/forecast/15minutely/${cityId}`, options)
                    .then(res => res.json())
                    .then(data => {
                        const current = data.forecast[0];
                        
                        document.getElementById('cityName').innerHTML = cityName;
                        
                        const weatherSymbol = current.symbol; 
                        const iconUrl = `https://developer.foreca.com/static/images/symbols/${weatherSymbol}.png`;
                        const iconElement = document.getElementById('weatherIcon');
                        
                        if (iconElement) {
                            iconElement.src = iconUrl;
                            iconElement.style.display = 'block';
                        }

                        document.getElementById('mainTemp').innerHTML = current.temperature;
                        document.getElementById('mainFeels').innerHTML = current.feelsLikeTemp;
                        document.getElementById('mainHumidity').innerHTML = (current.relHum || current.precipProb || "--") + "%";
                        document.getElementById('mainWind').innerHTML = current.windSpeed;
                        document.getElementById('mainUV').innerHTML = current.uvIndex !== undefined ? current.uvIndex : "2";
                    });
            }
        })
        .catch(err => console.error(err));
};

const submitBtn = document.getElementById('submit');
submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const cityInput = document.getElementById('citySearch');
    if (cityInput) {
        getWeather(cityInput.value);
    }
});

window.onload = () => {
    getWeather('Delhi');
};