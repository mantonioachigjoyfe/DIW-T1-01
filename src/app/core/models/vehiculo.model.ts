export interface Vehiculo {
  id: number;
  marca: string;
  modelo: string;
  anio: number;
  precio: number;
  kilometros: number;
  combustible: 'Gasolina' | 'Diésel' | 'Híbrido' | 'Eléctrico';
  transmision: 'Automático' | 'Manual';
  potenciaCv: number;
  categoria: 'Berlina' | 'SUV' | 'Deportivo' | 'Compacto';
  imagen: string;
  destacado: boolean;
  descripcion: string;
}