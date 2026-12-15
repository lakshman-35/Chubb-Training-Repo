import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MapDemo } from './map-demo';

describe('MapDemo', () => {
  let component: MapDemo;
  let fixture: ComponentFixture<MapDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(MapDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
