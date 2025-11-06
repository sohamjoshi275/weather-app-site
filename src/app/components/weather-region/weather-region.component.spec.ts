import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeatherRegionComponent } from './weather-region.component';

describe('WeatherRegionComponent', () => {
  let component: WeatherRegionComponent;
  let fixture: ComponentFixture<WeatherRegionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WeatherRegionComponent]
    });
    fixture = TestBed.createComponent(WeatherRegionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
