import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-heavy-card',
  imports: [],
  templateUrl: './heavy-card.html',
  styleUrl: './heavy-card.css'
})
export class HeavyCard implements OnInit {
  @Input() label = 'Componente diferido';
  @Input() color = '#3B7DD8';

  loadedAt = '';
  bars: number[] = [];

  ngOnInit(): void {
    this.loadedAt = new Date().toLocaleTimeString('es-MX');
    this.bars = [85, 60, 95, 45, 75];
  }
}
