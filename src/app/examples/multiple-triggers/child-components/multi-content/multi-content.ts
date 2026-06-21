import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-multi-content',
  imports: [],
  templateUrl: './multi-content.html',
  styleUrl: './multi-content.css'
})
export class MultiContent implements OnInit {
  loadedAt = '';

  ngOnInit(): void {
    this.loadedAt = new Date().toLocaleTimeString('es-MX');
  }
}
