import { Component, signal } from '@angular/core';
import { CodeBlock } from '../../shared/code-block/code-block';
import { HeavyCard } from '../../shared/heavy-card/heavy-card';

@Component({
  selector: 'app-loading-demo',
  imports: [CodeBlock, HeavyCard],
  templateUrl: './loading-demo.html',
  styleUrl: './loading-demo.css'
})
export class LoadingDemo {
  key = signal(0);

  reset(): void {
    this.key.update(k => k + 1);
  }

  readonly snippet = `@defer (on timer(3000ms)) {
  <app-heavy-card label="Contenido cargado" />
} @loading (after 150ms; minimum 600ms) {
  <div class="loading-spinner">
    <div class="spinner"></div>
    <p>Cargando módulo...</p>
  </div>
} @placeholder {
  <div class="placeholder-box">
    Haz clic en "Reiniciar" y espera...
  </div>
}`;

  readonly snippetExplain = `// after 150ms  → el bloque @loading aparece
//               SOLO si la carga tarda más de 150ms.
//               Evita un parpadeo del spinner en
//               conexiones rápidas.

// minimum 600ms → una vez visible, el spinner se
//               muestra por lo menos 600ms, aunque
//               el contenido cargue antes.
//               Evita un parpadeo al desaparecer.`;
}
