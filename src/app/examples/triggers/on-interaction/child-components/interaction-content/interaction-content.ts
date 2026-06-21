import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-interaction-content',
  imports: [],
  templateUrl: './interaction-content.html',
  styleUrl: './interaction-content.css'
})
export class InteractionContent implements OnInit {
  loadedAt = '';

  ngOnInit(): void {
    this.loadedAt = new Date().toLocaleTimeString('es-MX');
  }
}
