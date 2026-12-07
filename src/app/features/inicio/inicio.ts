import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../core/services/vehiculos.service';
import { TarjetaVehiculo } from '../../shared/components/tarjeta-vehiculo/tarjeta-vehiculo';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, TarjetaVehiculo],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  protected readonly vehiculosService = inject(VehiculosService);
}