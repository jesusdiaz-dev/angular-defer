import { Component } from '@angular/core';
import { CodeBlock } from '../../shared/code-block/code-block';
import { ErrorContent } from './child-components/error-content/error-content';

@Component({
  selector: 'app-error-demo',
  imports: [CodeBlock, ErrorContent],
  templateUrl: './error-demo.html',
  styleUrl: './error-demo.css'
})
export class ErrorDemo {
  readonly snippet = `@defer (on immediate) {
  <!-- ErrorContent lanza un error en el constructor -->
  <app-error-content />
} @error {
  <div class="error-box">
    <span>💥</span>
    <h3>¡Algo salió mal!</h3>
    <p>El bloque @error captura este fallo.</p>
  </div>
} @placeholder {
  <p>Iniciando carga...</p>
}`;

  readonly snippetScope = `// @error captura:
// ✅ Errores de red (chunk JS no descargable)
// ✅ Errores en constructor() de la clase

// @error NO captura:
// ❌ Errores en ngOnInit() — el template ya se renderizó
// ❌ Errores en expresiones de la plantilla
//    (ej: {{ undefinedVar.prop }})
// ❌ Errores async dentro del componente
//    (ej: un Observable que falla después)
// ❌ Errores en componentes hijos del diferido`;
}
