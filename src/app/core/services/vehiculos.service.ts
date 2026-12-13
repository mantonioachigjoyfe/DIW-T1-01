import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Vehiculo } from '../models/vehiculo.model';

@Injectable({
  providedIn: 'root',
})
export class VehiculosService {
  private readonly http = inject(HttpClient);

  private readonly _vehiculos = signal<Vehiculo[]>([]);
  readonly cargando = signal<boolean>(true);
  readonly error = signal<string | null>(null);

  readonly filtroTexto = signal<string>('');
  readonly filtroCombustible = signal<string>('Todos');
  readonly filtroCategoria = signal<string>('Todas');

  readonly vehiculos = this._vehiculos.asReadonly();

  readonly vehiculosDestacados = computed(() =>
    this._vehiculos().filter((v) => v.destacado)
  );

  readonly vehiculosFiltrados = computed(() => {
    const texto = this.filtroTexto().toLowerCase().trim();
    const combustible = this.filtroCombustible();
    const categoria = this.filtroCategoria();

    return this._vehiculos().filter((v) => {
      const coincideTexto =
        !texto ||
        v.marca.toLowerCase().includes(texto) ||
        v.modelo.toLowerCase().includes(texto);

      const coincideCombustible =
        combustible === 'Todos' || v.combustible === combustible;

      const coincideCategoria =
        categoria === 'Todas' || v.categoria === categoria;

      return coincideTexto && coincideCombustible && coincideCategoria;
    });
  });

  readonly vehiculoSeleccionado = signal<Vehiculo | null>(null);

  abrirDetalle(vehiculo: Vehiculo): void {
    this.vehiculoSeleccionado.set(vehiculo);
  }

  cerrarDetalle(): void {
    this.vehiculoSeleccionado.set(null);
  }

  constructor() {
    this.cargarVehiculos();
  }

  private cargarVehiculos(): void {
    this.http.get<Vehiculo[]>('/data/vehiculos.json').subscribe({
      next: (datos) => {
        this._vehiculos.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los vehículos del catálogo.');
        this.cargando.set(false);
      },
    });
  }

  obtenerPorId(id: number): Vehiculo | undefined {
    return this._vehiculos().find((v) => v.id === id);
  }

  limpiarFiltros(): void {
    this.filtroTexto.set('');
    this.filtroCombustible.set('Todos');
    this.filtroCategoria.set('Todas');
  }
}