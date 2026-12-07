import { Component, inject } from '@angular/core';
import { VehiculosService } from '../../core/services/vehiculos.service';
import { TarjetaVehiculo } from '../../shared/components/tarjeta-vehiculo/tarjeta-vehiculo';

@Component({
  selector: 'app-catalogo',
  imports: [TarjetaVehiculo],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  protected readonly vehiculosService = inject(VehiculosService);

  protected readonly combustibles = ['Todos', 'Gasolina', 'Diésel', 'Híbrido', 'Eléctrico'];
  protected readonly categorias = ['Todas', 'Berlina', 'SUV', 'Deportivo', 'Compacto'];

  actualizarBusqueda(evento: Event): void {
    const valor = (evento.target as HTMLInputElement).value;
    this.vehiculosService.filtroTexto.set(valor);
  }

  actualizarCombustible(evento: Event): void {
    const valor = (evento.target as HTMLSelectElement).value;
    this.vehiculosService.filtroCombustible.set(valor);
  }

  actualizarCategoria(evento: Event): void {
    const valor = (evento.target as HTMLSelectElement).value;
    this.vehiculosService.filtroCategoria.set(valor);
  }
}