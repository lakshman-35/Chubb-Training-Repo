import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MergeMapDemo } from './merge-map-demo';

describe('MergeMapDemo', () => {
  let component: MergeMapDemo;
  let fixture: ComponentFixture<MergeMapDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MergeMapDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(MergeMapDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
