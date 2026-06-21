import { Component } from '@angular/core';
import { CodeBlock } from '../../../shared/code-block/code-block';
import { IdleContent } from './child-components/idle-content/idle-content';

@Component({
  selector: 'app-on-idle',
  imports: [CodeBlock, IdleContent],
  templateUrl: './on-idle.html',
  styleUrl: './on-idle.css'
})
export class OnIdle {
  readonly snippet = `@defer (on idle) {
  <app-idle-content />
} @placeholder {
  <div class="placeholder-box">
    😴 Esperando que el navegador esté inactivo...
  </div>
}`;

  readonly snippetDetail = `// "on idle" usa requestIdleCallback() internamente.
// El navegador llama a la función cuando NO tiene:
//   - Tareas en la cola de eventos pendientes
//   - Animaciones o repintados en curso
//   - Ningún script bloqueante ejecutándose

// Es el trigger por DEFECTO si no especificas ninguno:
@defer { ... }           // equivale a:
@defer (on idle) { ... } // esto mismo`;
}
