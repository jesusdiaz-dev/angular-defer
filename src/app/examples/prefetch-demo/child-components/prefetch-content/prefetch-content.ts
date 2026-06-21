import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-prefetch-content',
  imports: [],
  templateUrl: './prefetch-content.html',
  styleUrl: './prefetch-content.css'
})
export class PrefetchContent implements OnInit {
  loadedAt = '';

  ngOnInit(): void {
    this.loadedAt = new Date().toLocaleTimeString('es-MX');
  }
}
