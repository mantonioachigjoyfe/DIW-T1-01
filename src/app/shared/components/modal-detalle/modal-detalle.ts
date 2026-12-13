import { Component, HostListener, inject, signal, effect } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { VehiculosService } from '../../../core/services/vehiculos.service';

@Component({
  selector: 'app-modal-detalle',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './modal-detalle.html',
  styleUrl: './modal-detalle.scss',
})
export class ModalDetalle {
  protected readonly vehiculosService = inject(VehiculosService);
  protected readonly reservaEnviada = signal<boolean>(false);

  constructor() {
    effect(() => {
      if (this.vehiculosService.vehiculoSeleccionado()) {
        this.reservaEnviada.set(false);
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.vehiculosService.vehiculoSeleccionado()) {
      this.cerrar();
    }
  }

  cerrar(): void {
    this.vehiculosService.cerrarDetalle();
  }

  solicitarInformacion(): void {
    this.reservaEnviada.set(true);
  }
}