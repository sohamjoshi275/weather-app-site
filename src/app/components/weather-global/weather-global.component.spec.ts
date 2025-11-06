import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeatherGlobalComponent } from './weather-global.component';

describe('WeatherGlobalComponent', () => {
  let component: WeatherGlobalComponent;
  let fixture: ComponentFixture<WeatherGlobalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WeatherGlobalComponent]
    });
    fixture = TestBed.createComponent(WeatherGlobalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
