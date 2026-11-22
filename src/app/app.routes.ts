import { Routes } from '@angular/router';
import { Inicio } from './features/inicio/inicio';
import { Catalogo } from './features/catalogo/catalogo';
import { DetalleVehiculo } from './features/detalle-vehiculo/detalle-vehiculo';
import { GuiaEstilo } from './features/guia-estilo/guia-estilo';

export const routes: Routes = [
    {path: '', component: Inicio},
    {path: 'catalogo', component: Catalogo},
    {path: 'detalle-vehiculo', component: DetalleVehiculo},
    {path: 'guia-estilo', component: GuiaEstilo},
    {path: '**', redirectTo: ''}
];
