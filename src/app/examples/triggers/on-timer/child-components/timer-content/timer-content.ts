import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-timer-content',
  imports: [],
  templateUrl: './timer-content.html',
  styleUrl: './timer-content.css'
})
export class TimerContent implements OnInit {
  loadedAt = '';

  ngOnInit(): void {
    this.loadedAt = new Date().toLocaleTimeString('es-MX');
  }
}
