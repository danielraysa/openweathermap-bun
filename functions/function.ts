import type { WeatherResponse } from "../interfaces/WeatherResponse";

export function mapApiToCamelCase(apiData: any): WeatherResponse {
  return {
    coord: {
      lon: apiData.coord.lon,
      lat: apiData.coord.lat,
    },
    weather: apiData.weather.map((w: any) => ({
      id: w.id,
      main: w.main,
      description: w.description,
      icon: w.icon,
    })),
    base: apiData.base,
    main: {
      temp: apiData.main.temp,
      feelsLike: apiData.main.feels_like,
      tempMin: apiData.main.temp_min,
      tempMax: apiData.main.temp_max,
      pressure: apiData.main.pressure,
      humidity: apiData.main.humidity,
      seaLevel: apiData.main.sea_level,
      groundLevel: apiData.main.grnd_level,
    },
    visibility: apiData.visibility,
    wind: {
      speed: apiData.wind.speed,
      deg: apiData.wind.deg,
      gust: apiData.wind.gust,
    },
    clouds: {
      all: apiData.clouds.all,
    },
    timestamp: apiData.dt,
    sys: {
      country: apiData.sys.country,
      sunrise: apiData.sys.sunrise,
      sunset: apiData.sys.sunset,
    },
    timezone: apiData.timezone,
    id: apiData.id,
    name: apiData.name,
    cod: apiData.cod,
  };
}
