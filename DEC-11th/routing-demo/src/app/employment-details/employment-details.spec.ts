import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmploymentDetails } from './employment-details';

describe('EmploymentDetails', () => {
  let component: EmploymentDetails;
  let fixture: ComponentFixture<EmploymentDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmploymentDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(EmploymentDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
