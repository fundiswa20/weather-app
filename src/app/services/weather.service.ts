import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Weather } from '../models/weather.model';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {

  constructor(private http: HttpClient) {}

  getCoordinates(city: string)
  {
    const name = encodeURIComponent(city.trim())
    return this.http.get<any>(
      `${environment.geocodingUrl}?name=${name}&count=1` //count = 1 because we ony want one city, the best match
    )
  }

  getWeather(latitude:number, longitude: number){

    return this.http.get<any>(
      `${environment.weatherUrl}?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    )
  }



}
