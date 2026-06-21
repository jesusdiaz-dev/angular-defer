import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-viewport-content',
  imports: [],
  templateUrl: './viewport-content.html',
  styleUrl: './viewport-content.css'
})
export class ViewportContent implements OnInit {
  loadedAt = '';

  ngOnInit(): void {
    this.loadedAt = new Date().toLocaleTimeString('es-MX');
  }
}
