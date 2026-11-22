import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FiltrosVehiculo } from './filtros-vehiculo';

describe('FiltrosVehiculo', () => {
  let component: FiltrosVehiculo;
  let fixture: ComponentFixture<FiltrosVehiculo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltrosVehiculo],
    }).compileComponents();

    fixture = TestBed.createComponent(FiltrosVehiculo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
