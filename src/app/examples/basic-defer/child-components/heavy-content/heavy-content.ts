import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-heavy-content',
  imports: [],
  templateUrl: './heavy-content.html',
  styleUrl: './heavy-content.css'
})
export class HeavyContent implements OnInit {
  loadedAt = '';
  items: string[] = [];

  ngOnInit(): void {
    this.loadedAt = new Date().toLocaleTimeString('es-MX');
    this.items = [
      'Módulo JavaScript descargado del servidor',
      'Componente instanciado por Angular',
      'ngOnInit ejecutado exitosamente',
      'Plantilla renderizada en el DOM',
    ];
  }
}
