import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FromMethos } from './from-methos';

describe('FromMethos', () => {
  let component: FromMethos;
  let fixture: ComponentFixture<FromMethos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FromMethos],
    }).compileComponents();

    fixture = TestBed.createComponent(FromMethos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
