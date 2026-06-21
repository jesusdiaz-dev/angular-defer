import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-immediate-content',
  imports: [],
  templateUrl: './immediate-content.html',
  styleUrl: './immediate-content.css'
})
export class ImmediateContent implements OnInit {
  loadedAt = '';

  ngOnInit(): void {
    this.loadedAt = new Date().toLocaleTimeString('es-MX');
  }
}
