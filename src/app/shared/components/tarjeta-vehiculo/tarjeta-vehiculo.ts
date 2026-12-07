import { Component, input } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Vehiculo } from '../../../core/models/vehiculo.model';

@Component({
  selector: 'app-tarjeta-vehiculo',
  imports: [CurrencyPipe, DecimalPipe, RouterLink],
  templateUrl: './tarjeta-vehiculo.html',
  styleUrl: './tarjeta-vehiculo.scss',
})
export class TarjetaVehiculo {
  readonly vehiculo = input.required<Vehiculo>();
}