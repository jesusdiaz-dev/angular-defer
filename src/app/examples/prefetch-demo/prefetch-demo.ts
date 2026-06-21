import { Component, signal } from '@angular/core';
import { CodeBlock } from '../../shared/code-block/code-block';
import { PrefetchContent } from './child-components/prefetch-content/prefetch-content';

@Component({
  selector: 'app-prefetch-demo',
  imports: [CodeBlock, PrefetchContent],
  templateUrl: './prefetch-demo.html',
  styleUrl: './prefetch-demo.css'
})
export class PrefetchDemo {
  readonly showContent = signal(false);

  show(): void {
    this.showContent.set(true);
  }

  reset(): void {
    this.showContent.set(false);
  }

  readonly snippet = `<div #hoverZone class="hover-zone">
  ⬇️ Pasa el cursor → prefetch del chunk
</div>

<button (click)="show()">Mostrar contenido</button>

@defer (when showContent(); prefetch on hover(hoverZone)) {
  <app-prefetch-content />
} @placeholder {
  <div class="placeholder-box">
    El chunk se pre-descarga al hacer hover;
    aparece al hacer click en el botón.
  </div>
}`;

  readonly snippetDetail = `// prefetch y render son INDEPENDIENTES:
//
// prefetch on hover(zone) → descarga el JS
//   cuando el cursor entra en #hoverZone.
//   El componente NO se renderiza todavía.
//
// when showContent()      → renderiza el componente
//   cuando showContent() sea true.
//   Si el chunk ya fue pre-descargado,
//   la renderización es INSTANTÁNEA.
//
// Puedes combinar cualquier trigger de prefetch
// con cualquier trigger de render:
@defer (on interaction(btn); prefetch on idle) { }
@defer (on viewport(el);    prefetch on hover(el)) { }
@defer (when cond;          prefetch on immediate) { }`;
}
