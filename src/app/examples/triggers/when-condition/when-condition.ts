import { Component, signal, computed } from '@angular/core';
import { CodeBlock } from '../../../shared/code-block/code-block';
import { ConditionContent } from './child-components/condition-content/condition-content';

@Component({
  selector: 'app-when-condition',
  imports: [CodeBlock, ConditionContent],
  templateUrl: './when-condition.html',
  styleUrl: './when-condition.css'
})
export class WhenCondition {
  readonly userName = signal('');
  readonly isReady = computed(() => this.userName().trim().length >= 3);

  onInput(event: Event): void {
    this.userName.set((event.target as HTMLInputElement).value);
  }

  readonly snippet = `<!-- when-condition.ts -->
readonly userName = signal('');
readonly isReady = computed(
  () => this.userName().trim().length >= 3
);

<!-- when-condition.html -->
<input
  type="text"
  (input)="onInput($event)"
  placeholder="Escribe tu nombre (mín. 3 letras)"
/>

@defer (when isReady()) {
  <app-condition-content [name]="userName()" />
} @placeholder {
  <div class="placeholder-box">
    Escribe al menos 3 caracteres...
  </div>
}`;

  readonly snippetDetail = `// "when" evalúa la expresión en cada ciclo de
// detección de cambios. Cuando se vuelve true,
// el bloque se carga.

// ⚠️ IMPORTANTE: es de UNA SOLA VÍA.
// Una vez cargado, NO se descarga aunque la
// condición vuelva a ser false.

// Diferencia con @if:
@if (condition) { ... }
// → Muestra/oculta en el DOM según la condición.
// → El componente se DESTRUYE cuando es false.

@defer (when condition) { ... }
// → Carga el chunk CUANDO la condición es true.
// → Una vez cargado, PERMANECE en el DOM.`;
}
