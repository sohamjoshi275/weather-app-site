import { Injectable } from '@angular/core';
import { Observable, of, timer, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private regions = ['India', 'Europe', 'USA', 'Australia'];

  constructor() {}

  getRegionalWeather(region: string): Observable<any> {
    // Emit new random data every 10 seconds
    return timer(0, 10000).pipe(
      switchMap(() => of({
        region,
        temperature: (25 + Math.floor(Math.random() * 10)) + '°C',
        humidity: (50 + Math.floor(Math.random() * 30)) + '%',
        condition: this.randomCondition()
      }))
    );
  }

  getGlobalWeather(): Observable<any> {
    // Emit new random data every 10 seconds
    return timer(0, 10000).pipe(
      switchMap(() => of({
        avgTemp: (20 + Math.floor(Math.random() * 10)) + '°C',
        avgHumidity: (60 + Math.floor(Math.random() * 20)) + '%',
        climateTrend: this.randomCondition()
      }))
    );
  }

  randomCondition() {
    const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Stormy', 'Windy', 'Humid'];
    return conditions[Math.floor(Math.random() * conditions.length)];
  }
}
