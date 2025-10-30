import { mapApiToCamelCase } from "../functions/function";
import type { Clouds, Coord, MainWeather, Sys, Weather, WeatherResponse, Wind } from "../interfaces/WeatherResponse";

export class WeatherModel implements WeatherResponse {
  coord: Coord;
  weather: Weather[];
  base: string;
  main: MainWeather;
  visibility: number;
  wind: Wind;
  clouds: Clouds;
  timestamp: number;
  sys: Sys;
  timezone: number;
  id: number;
  name: string;
  cod: number;

  constructor(data: WeatherResponse) {
    Object.assign(this, data);
  }

  get temperatureF(): number {
    return (this.main.temp * 9) / 5 + 32;
  }

  get formattedDate(): string {
    return new Date(this.timestamp * 1000).toLocaleString();
  }

  get sunriseLocal(): string {
    return new Date(this.sys.sunrise * 1000).toLocaleTimeString();
  }
}

/** Factory function */
export function toWeatherModel(apiJson: any): WeatherModel {
  const camelCaseData = mapApiToCamelCase(apiJson);
  return new WeatherModel(camelCaseData);
}
