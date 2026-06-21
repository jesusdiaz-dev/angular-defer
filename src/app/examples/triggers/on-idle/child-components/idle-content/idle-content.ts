import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-idle-content',
  imports: [],
  templateUrl: './idle-content.html',
  styleUrl: './idle-content.css'
})
export class IdleContent implements OnInit {
  loadedAt = '';

  ngOnInit(): void {
    this.loadedAt = new Date().toLocaleTimeString('es-MX');
  }
}
