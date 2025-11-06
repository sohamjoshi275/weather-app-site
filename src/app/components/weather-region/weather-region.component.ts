import { Component, Input, OnInit } from '@angular/core';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-weather-region',
  templateUrl: './weather-region.component.html',
  styleUrls: ['./weather-region.component.css']
})
export class WeatherRegionComponent implements OnInit {
  @Input() region = 'India';
  weatherData: any;
  loading = false;

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.weatherService.getRegionalWeather(this.region).subscribe(data => {
      this.showLoader();
      setTimeout(() => {
        this.weatherData = data;
        this.loading = false;
      }, 1000); // show loader for 1 second
    });
  }

  private showLoader() {
    this.loading = true;
  }
}
