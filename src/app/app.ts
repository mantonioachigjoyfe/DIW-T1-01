import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/components/header/header';
import { Footer } from './shared/components/footer/footer';
import { ModalDetalle } from './shared/components/modal-detalle/modal-detalle';

@Component({
  imports: [RouterOutlet, Header, Footer, ModalDetalle],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('DIW-T1-01');
}