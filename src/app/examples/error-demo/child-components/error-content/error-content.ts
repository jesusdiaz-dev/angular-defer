import { Component } from '@angular/core';

@Component({
  selector: 'app-error-content',
  imports: [],
  templateUrl: './error-content.html',
  styleUrl: './error-content.css'
})
export class ErrorContent {
  constructor() {
    throw new Error('¡Error simulado! El componente falló al inicializarse.');
  }
}
