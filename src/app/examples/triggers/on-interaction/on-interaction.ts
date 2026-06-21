import { Component } from '@angular/core';
import { CodeBlock } from '../../../shared/code-block/code-block';
import { InteractionContent } from './child-components/interaction-content/interaction-content';

@Component({
  selector: 'app-on-interaction',
  imports: [CodeBlock, InteractionContent],
  templateUrl: './on-interaction.html',
  styleUrl: './on-interaction.css'
})
export class OnInteraction {
  readonly snippet = `<button #interactionBtn class="crayon-btn blue">
  👆 Click o Tab para cargar
</button>

@defer (on interaction(interactionBtn)) {
  <app-interaction-content />
} @placeholder {
  <div class="placeholder-box">
    Presiona el botón de arriba...
  </div>
}`;

  readonly snippetDetail = `// on interaction escucha dos eventos en el elemento:
//   → click
//   → focus (útil para navegación con teclado/Tab)

// Si omites el parámetro, escucha al elemento
// raíz del propio bloque @defer:
@defer (on interaction) {
  <app-big-menu />  // carga al hacer click aquí
}

// Caso de uso ideal: menús, tooltips, modales
// que solo se necesitan si el usuario los activa.`;
}
