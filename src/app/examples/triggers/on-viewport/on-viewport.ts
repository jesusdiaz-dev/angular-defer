import { Component } from '@angular/core';
import { CodeBlock } from '../../../shared/code-block/code-block';
import { ViewportContent } from './child-components/viewport-content/viewport-content';

@Component({
  selector: 'app-on-viewport',
  imports: [CodeBlock, ViewportContent],
  templateUrl: './on-viewport.html',
  styleUrl: './on-viewport.css'
})
export class OnViewport {
  readonly snippet = `<!-- #sentinel es la referencia del elemento centinela -->
<div #sentinel class="scroll-sentinel">
  👁️ Desplázate hasta aquí para activar la carga
</div>

@defer (on viewport(sentinel)) {
  <app-viewport-content />
} @placeholder {
  <div class="placeholder-box">
    Fuera de pantalla — aún no cargado
  </div>
}`;

  readonly snippetDetail = `// on viewport usa IntersectionObserver internamente.
// El elemento referenciado (#sentinel) DEBE:
//   ✅ Estar en el flujo del documento (visible)
//   ✅ No estar oculto por overflow:hidden del padre
//   ✅ Estar en el mismo scope de la plantilla

// El trigger se activa cuando el elemento
// entra en el viewport (o un umbral definido).
// NO requiere @ViewChild — es solo una
// variable de plantilla (#nombre).`;
}
