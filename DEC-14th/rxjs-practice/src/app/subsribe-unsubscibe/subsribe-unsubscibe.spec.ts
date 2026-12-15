import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SubsribeUnsubscibe } from './subsribe-unsubscibe';

describe('SubsribeUnsubscibe', () => {
  let component: SubsribeUnsubscibe;
  let fixture: ComponentFixture<SubsribeUnsubscibe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubsribeUnsubscibe],
    }).compileComponents();

    fixture = TestBed.createComponent(SubsribeUnsubscibe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
