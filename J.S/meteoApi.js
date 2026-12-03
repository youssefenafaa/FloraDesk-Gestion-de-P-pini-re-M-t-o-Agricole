

const URL_METEO_API="https://api.open-meteo.com/v1/forecast"

export async function getWeather(laltitude,longitude){
  const params = {
        latitude: laltitude,
        longitude: longitude,
        current: [
            "temperature_2m",
            "relative_humidity_2m",
            "wind_speed_10m",
            "apparent_temperature",
            "is_day",
            "precipitation"
        ].join(","),
        timezone: "auto",
        temperature_unit: "celsius",
        wind_speed_unit: "kmh"
    };
 const response = await axios.get(URL_METEO_API, {
        params: params
    });

    return response.data;
}
getWeather()
