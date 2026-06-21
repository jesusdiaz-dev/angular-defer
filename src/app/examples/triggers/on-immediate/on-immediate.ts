import { Component } from '@angular/core';
import { CodeBlock } from '../../../shared/code-block/code-block';
import { ImmediateContent } from './child-components/immediate-content/immediate-content';

@Component({
  selector: 'app-on-immediate',
  imports: [CodeBlock, ImmediateContent],
  templateUrl: './on-immediate.html',
  styleUrl: './on-immediate.css'
})
export class OnImmediate {
  readonly snippet = `@defer (on immediate) {
  <app-immediate-content />
} @loading (after 0ms; minimum 200ms) {
  <div class="loading-spinner">
    <div class="spinner"></div>
    <p>Descargando chunk...</p>
  </div>
} @placeholder {
  <div class="placeholder-box">
    Iniciando descarga inmediata...
  </div>
}`;

  readonly snippetComparison = `// on immediate vs importación normal:

// Importación NORMAL (no diferida):
import { HeavyComp } from './heavy';
// → HeavyComp está en el bundle inicial
// → Se carga SIEMPRE, lo use el usuario o no

// on immediate (diferida):
@defer (on immediate) { <app-heavy-comp /> }
// → HeavyComp está en un chunk SEPARADO
// → Se descarga justo al renderizar el padre
// → Igual de "rápido" percibido, pero el
//   bundle inicial es más pequeño`;
}
