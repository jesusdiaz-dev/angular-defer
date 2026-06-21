import { Component } from '@angular/core';
import { CodeBlock } from '../../shared/code-block/code-block';
import { MultiContent } from './child-components/multi-content/multi-content';

@Component({
  selector: 'app-multiple-triggers',
  imports: [CodeBlock, MultiContent],
  templateUrl: './multiple-triggers.html',
  styleUrl: './multiple-triggers.css'
})
export class MultipleTriggers {
  readonly snippetViewportIdle = `<!-- Render: viewport | Prefetch: idle -->
@defer (on viewport(sentinel); prefetch on idle) {
  <app-multi-content />
} @placeholder {
  <div class="placeholder-box">
    El JS se pre-descarga en idle;
    renderiza al entrar al viewport.
  </div>
}`;

  readonly snippetMultiRender = `<!-- Múltiples triggers de RENDER: el que
     se active primero gana -->
@defer (on idle; on timer(3000ms)) {
  <app-heavy />
}
// → Carga cuando el navegador esté inactivo
//   O después de 3 segundos, lo que pase antes.

@defer (on interaction(btn); on viewport(el)) {
  <app-heavy />
}
// → Carga al hacer click en btn
//   O cuando el elemento #el entra al viewport.`;

  readonly snippetSyntax = `// Regla de sintaxis:
// Los triggers se separan con punto y coma ( ; )

@defer (
  on viewport(el);     // trigger de render 1
  on idle;             // trigger de render 2
  prefetch on hover(el) // trigger de prefetch
) {
  <app-content />
}

// Un @defer puede tener:
// → Múltiples triggers de render (el primero activa)
// → Un solo trigger de prefetch`;
}
