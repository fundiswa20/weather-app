import { Component } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { Weather} from '../../models/weather.model';
import { WeatherService } from '../../services/weather.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-weather',
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.css',
})
export class WeatherComponent {

weather : Weather | null =null;
city = '';
loading = false;
errorMessage : string | null= null;


constructor(
  private weatherService : WeatherService // inject service
){}

 weatherCodeMap: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  61: "Light rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Light snow",
  80: "Rain showers",
  95: "Thunderstorm"
};

mapWeatherCode(code: number): string{
 return this.weatherCodeMap[code] || "Unknown weather condition"
}

searchWeather(){
  if(!this.city){
    this.errorMessage = 'Please enter a city name.';
    return;
  }
  this.loading = true;
  this.errorMessage = null;

//get coordinates
this.weatherService.getCoordinates(this.city).subscribe({
  next: (geocodingData) => {
    if(!geocodingData.results ||geocodingData.results.length === 0)
    {
      this.errorMessage = 'City not found. Please enter a valid city name.';
      this.loading = false
      return;
    }

    const location = geocodingData.results[0];
    const lat = location.latitude;
    const long = location.longitude;

    //get weather
    this.weatherService.getWeather(lat, long).subscribe({
      next: (weatherData) =>{
        this.weather = {
          location: this.city,
          temperature: weatherData.current_weather.temperature,
          windspeed: weatherData.current_weather.windspeed,
          description: this.mapWeatherCode(weatherData.current_weather.weathercode),
          lastUpdated : new Date()
        };
        this.loading = false;
      },

      error : () =>{
        this.errorMessage = 'Failed to fetch weather data. Please try again later.';
        this.loading = false;
      }

    });
  },

  error: (err) =>{
    console.log('Geocoding API error' , err)
    this.errorMessage = 'Failed to fetch city coordinates. Please try again.'
    this.loading = false;
  }
})
}
}
