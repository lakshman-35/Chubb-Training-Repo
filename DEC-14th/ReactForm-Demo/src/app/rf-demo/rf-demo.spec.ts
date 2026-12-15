import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RfDemo } from './rf-demo';

describe('RfDemo', () => {
  let component: RfDemo;
  let fixture: ComponentFixture<RfDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RfDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(RfDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
