import { Component, inject, input, computed, signal } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../core/services/vehiculos.service';

@Component({
  selector: 'app-detalle-vehiculo',
  imports: [CurrencyPipe, DecimalPipe, RouterLink],
  templateUrl: './detalle-vehiculo.html',
  styleUrl: './detalle-vehiculo.scss',
})
export class DetalleVehiculo {
  protected readonly vehiculosService = inject(VehiculosService);

  // Recibe el :id directamente de la ruta
  readonly id = input<string>();
  protected readonly reservaEnviada = signal<boolean>(false);

  protected readonly vehiculo = computed(() => {
    const idNumerico = Number(this.id());
    if (isNaN(idNumerico)) return undefined;
    return this.vehiculosService.obtenerPorId(idNumerico);
  });

  solicitarInformacion(): void {
    this.reservaEnviada.set(true);
  }
}