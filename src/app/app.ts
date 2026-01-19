import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherComponent } from "./components/weather.component/weather.component";
import { HttpClientModule } from '@angular/common/http';
@Component({
  selector: 'app-root',
  imports: [HttpClientModule,
    WeatherComponent,
    FormsModule,
    CommonModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('weather-app');
}
