import { Component, inject, input } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Vehiculo } from '../../../core/models/vehiculo.model';
import { VehiculosService } from '../../../core/services/vehiculos.service';

@Component({
  selector: 'app-tarjeta-vehiculo',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './tarjeta-vehiculo.html',
  styleUrl: './tarjeta-vehiculo.scss',
})
export class TarjetaVehiculo {
  private readonly vehiculosService = inject(VehiculosService);
  readonly vehiculo = input.required<Vehiculo>();

  verDetalle(): void {
    this.vehiculosService.abrirDetalle(this.vehiculo());
  }
}