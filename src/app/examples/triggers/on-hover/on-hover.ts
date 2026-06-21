import { Component } from '@angular/core';
import { CodeBlock } from '../../../shared/code-block/code-block';
import { HoverContent } from './child-components/hover-content/hover-content';

@Component({
  selector: 'app-on-hover',
  imports: [CodeBlock, HoverContent],
  templateUrl: './on-hover.html',
  styleUrl: './on-hover.css'
})
export class OnHover {
  readonly snippet = `<div #hoverZone class="hover-zone">
  🖱️ Pasa el cursor aquí para cargar
</div>

@defer (on hover(hoverZone)) {
  <app-hover-content />
} @placeholder {
  <div class="placeholder-box">
    Mueve el cursor sobre la zona amarilla...
  </div>
}`;

  readonly snippetDetail = `// on hover escucha mouseenter en el elemento.
// Se activa una sola vez — no se desactiva al salir.

// Si omites el parámetro, escucha al
// elemento del propio placeholder:
@defer (on hover) {
  <app-hover-content />
} @placeholder {
  <div>Pasa el cursor aquí</div>  // ← escucha aquí
}

// Caso de uso ideal: previsualizaciones, dropdowns,
// tarjetas con info extra que aparecen al hacer hover.`;
}
