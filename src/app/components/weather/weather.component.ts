import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent implements OnInit {
  cities = ['Mumbai', 'Delhi', 'Bengaluru', 'Kolkata'];
  cityData: any[] = [];
  loading: boolean[] = [true, true, true, true, true];

  ngOnInit() {
    this.loadAllCitiesWeather();

    // Update every 10 seconds
    setInterval(() => {
      this.loadAllCitiesWeather();
    }, 10000);
  }

  loadAllCitiesWeather() {
    this.cities.forEach((city, index) => {
      this.loading[index] = true;
      setTimeout(() => {
        this.cityData[index] = this.getMockWeather(city);
        this.loading[index] = false;
      }, 1000); // loader for 1 second
    });
  }

  getMockWeather(city: string) {
    const data: any = {
      'Mumbai': { temp: 31, humidity: 78, condition: 'Humid' },
      'Delhi': { temp: 28, humidity: 45, condition: 'Clear Sky' },
      'Bengaluru': { temp: 24, humidity: 65, condition: 'Cloudy' },
      'Chennai': { temp: 32, humidity: 70, condition: 'Hot & Humid' },
      'Kolkata': { temp: 30, humidity: 80, condition: 'Thunderstorms' },
    };
    return data[city];
  }
}
