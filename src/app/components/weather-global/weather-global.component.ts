import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../../services/weather.service';
import { tap, delay } from 'rxjs/operators';

@Component({
  selector: 'app-weather-global',
  templateUrl: './weather-global.component.html',
  styleUrls: ['./weather-global.component.css']
})
export class WeatherGlobalComponent implements OnInit {
  globalData: any;
  loading = false;

  constructor(private weatherService: WeatherService) { }

  ngOnInit() {
    this.weatherService.getGlobalWeather()
      .pipe(
        tap(() => this.showLoader()),   // show loader before each update
        delay(1000)                     // wait 1 second to simulate fetch
      )
      .subscribe({
        next: (data) => {
          this.globalData = data;
          this.loading = false;
        },
        error: (err) => console.error(err)
      });
  }

  private showLoader() {
    this.loading = true;
  }
}
