import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaVehiculo } from './tarjeta-vehiculo';

describe('TarjetaVehiculo', () => {
  let component: TarjetaVehiculo;
  let fixture: ComponentFixture<TarjetaVehiculo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaVehiculo],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaVehiculo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
