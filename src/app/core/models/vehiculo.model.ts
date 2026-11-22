export interface Vehiculo {
    id: number;
    marca: string;
    modelo:string;
    precio: number;
    año: number;
    combustible: 'Gasolina' | 'Diésel' | 'Híbrido' | 'Eléctrico';
}