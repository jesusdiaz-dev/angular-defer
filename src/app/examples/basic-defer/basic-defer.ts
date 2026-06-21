import { Component } from '@angular/core';
import { CodeBlock } from '../../shared/code-block/code-block';
import { HeavyContent } from './child-components/heavy-content/heavy-content';

@Component({
  selector: 'app-basic-defer',
  imports: [CodeBlock, HeavyContent],
  templateUrl: './basic-defer.html',
  styleUrl: './basic-defer.css'
})
export class BasicDefer {
  readonly snippet = `@defer {
  <app-heavy-content />
} @placeholder {
  <div class="placeholder-box">
    Esperando que el navegador esté inactivo...
  </div>
}`;

  readonly snippetExplain = `// En basic-defer.ts:
// HeavyContent se lista en imports[] normalmente.
// Angular detecta que SOLO se usa dentro de @defer
// y lo separa en un chunk JS independiente
// de forma automática. No necesitas hacer nada más.

@Component({
  imports: [CodeBlock, HeavyContent], // ← aquí
  templateUrl: './basic-defer.html',
})
export class BasicDefer { }`;
}
