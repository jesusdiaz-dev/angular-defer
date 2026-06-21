import { Component, signal } from '@angular/core';
import { CodeBlock } from '../../shared/code-block/code-block';
import { HeavyCard } from '../../shared/heavy-card/heavy-card';

@Component({
  selector: 'app-placeholder-demo',
  imports: [CodeBlock, HeavyCard],
  templateUrl: './placeholder-demo.html',
  styleUrl: './placeholder-demo.css'
})
export class PlaceholderDemo {
  key = signal(0);

  reset(): void {
    this.key.update(k => k + 1);
  }

  readonly snippetBasic = `@defer (on timer(3000ms)) {
  <app-heavy-card label="Con placeholder mínimo" />
} @placeholder {
  <div class="placeholder-box">
    Esperando trigger...
  </div>
}`;

  readonly snippetMinimum = `@defer (on timer(3000ms)) {
  <app-heavy-card label="Con minimum 1000ms" />
} @placeholder (minimum 1000ms) {
  <div class="shimmer-box">
    <!-- El placeholder se muestra MÍNIMO 1 segundo,
         aunque el contenido cargue antes. -->
  </div>
}`;
}
