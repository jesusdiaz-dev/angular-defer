import { Component } from '@angular/core';
import { CodeBlock } from '../../../shared/code-block/code-block';
import { TimerContent } from './child-components/timer-content/timer-content';

@Component({
  selector: 'app-on-timer',
  imports: [CodeBlock, TimerContent],
  templateUrl: './on-timer.html',
  styleUrl: './on-timer.css'
})
export class OnTimer {
  readonly snippet = `@defer (on timer(5000ms)) {
  <app-timer-content />
} @placeholder {
  <div class="countdown-placeholder">
    <p>Cargando en 5 segundos...</p>
    <div class="countdown-bar"></div>
  </div>
}`;

  readonly snippetDetail = `// on timer(Xms) usa setTimeout() internamente.
// El tiempo se empieza a contar desde que el
// componente padre renderiza el bloque @defer.

// Unidades aceptadas:
@defer (on timer(500ms))  { ... } // milisegundos
@defer (on timer(2s))     { ... } // segundos
@defer (on timer(1.5s))   { ... } // decimales

// Caso de uso: banners de cookies, notificaciones,
// chats de soporte que aparecen después de X segundos.`;
}
