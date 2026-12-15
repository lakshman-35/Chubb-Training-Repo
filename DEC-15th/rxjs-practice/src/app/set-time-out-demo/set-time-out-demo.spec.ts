import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SetTimeOutDemo } from './set-time-out-demo';

describe('SetTimeOutDemo', () => {
  let component: SetTimeOutDemo;
  let fixture: ComponentFixture<SetTimeOutDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetTimeOutDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(SetTimeOutDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
