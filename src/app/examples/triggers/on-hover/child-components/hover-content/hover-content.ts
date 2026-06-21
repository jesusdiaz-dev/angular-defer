import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hover-content',
  imports: [],
  templateUrl: './hover-content.html',
  styleUrl: './hover-content.css'
})
export class HoverContent implements OnInit {
  loadedAt = '';

  ngOnInit(): void {
    this.loadedAt = new Date().toLocaleTimeString('es-MX');
  }
}
