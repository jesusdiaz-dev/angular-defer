import { Component } from '@angular/core';
import { CodeBlock } from '../../shared/code-block/code-block';

@Component({
  selector: 'app-wrong-vs-right',
  imports: [CodeBlock],
  templateUrl: './wrong-vs-right.html',
  styleUrl: './wrong-vs-right.css'
})
export class WrongVsRight {
  readonly mistakes = [
    {
      id: 1,
      title: 'Usar *ngIf en lugar de @defer',
      wrong: `<!-- ❌ INCORRECTO -->
<!-- *ngIf oculta el DOM, pero el JS
     del componente ya está en el bundle.
     No hay lazy loading real. -->
<div *ngIf="show">
  <app-heavy-component />
</div>`,
      right: `<!-- ✅ CORRECTO -->
<!-- @defer separa el componente en un
     chunk JS independiente. El bundle
     inicial es genuinamente más pequeño. -->
@defer (on interaction(btn)) {
  <app-heavy-component />
} @placeholder {
  <div class="placeholder-box">
    Haz click para cargar...
  </div>
}`,
      explanation: '*ngIf y @if solo controlan la visibilidad del DOM. El JavaScript del componente ya fue descargado. @defer es el único mecanismo que divide el bundle.'
    },
    {
      id: 2,
      title: 'No proporcionar @placeholder',
      wrong: `<!-- ❌ INCORRECTO -->
<!-- Sin @placeholder, el espacio
     queda vacío mientras carga.
     El usuario no sabe qué esperar. -->
@defer (on idle) {
  <app-dashboard />
}`,
      right: `<!-- ✅ CORRECTO -->
<!-- Un @placeholder da retroalimentación
     visual inmediata mientras espera. -->
@defer (on idle) {
  <app-dashboard />
} @placeholder {
  <div class="placeholder-box">
    ⏳ Preparando dashboard...
  </div>
}`,
      explanation: 'Sin @placeholder el bloque simplemente no muestra nada. El usuario ve un espacio vacío sin saber si algo va a aparecer. Siempre proporciona un @placeholder.'
    },
    {
      id: 3,
      title: 'Esperar que @error capture errores de plantilla',
      wrong: `<!-- ❌ INCORRECTO -->
<!-- @error NO captura errores de
     expresiones en la plantilla.
     Esto rompe la app silenciosamente. -->
@defer (on idle) {
  {{ undefinedObj.property }}
} @error {
  <p>Este @error NO se activará</p>
}`,
      right: `<!-- ✅ CORRECTO -->
<!-- @error captura: errores de red y
     errores en constructor/ngOnInit.
     Para plantillas, usa optional chaining. -->
@defer (on idle) {
  <app-safe-component />
} @error {
  <p>💥 Error al cargar el módulo</p>
}

<!-- En la plantilla del componente: -->
{{ undefinedObj?.property ?? 'Sin datos' }}`,
      explanation: '@error solo captura fallos de carga del chunk (red) y errores en constructor/ngOnInit. Los errores de evaluación de plantilla, errores async y errores en hijos no se capturan aquí.'
    },
    {
      id: 4,
      title: 'Ocultar el elemento de viewport con overflow:hidden',
      wrong: `<!-- ❌ INCORRECTO -->
<!-- El elemento centinela está dentro
     de un contenedor overflow:hidden.
     IntersectionObserver no lo detecta. -->
<div style="overflow: hidden; height: 0">
  <div #trigger>centinela oculto</div>
</div>

@defer (on viewport(trigger)) {
  <app-content />
}`,
      right: `<!-- ✅ CORRECTO -->
<!-- El elemento centinela debe estar
     en el flujo normal del documento,
     visible y desplazable. -->
<div class="scroll-spacer">Desplázate...</div>
<div #trigger class="scroll-sentinel">
  Disparador visible
</div>

@defer (on viewport(trigger)) {
  <app-content />
}`,
      explanation: 'on viewport usa IntersectionObserver, que requiere que el elemento esté en el flujo del documento. Un elemento dentro de overflow:hidden o display:none jamás será "intersected".'
    },
    {
      id: 5,
      title: 'Creer que "when" desactiva el componente',
      wrong: `<!-- ❌ INCORRECTO (malentendido) -->
<!-- El desarrollador espera que al
     borrar el input, el componente
     desaparezca. Eso no ocurre. -->
readonly show = signal(false);

@defer (when show()) {
  <app-heavy />
}
<!-- Una vez cargado, PERMANECE aunque
     show() vuelva a ser false. -->`,
      right: `<!-- ✅ CORRECTO -->
<!-- Si necesitas mostrar/ocultar,
     combina @defer con @if DESPUÉS
     de que el componente haya cargado. -->
readonly loaded = signal(false);
readonly show   = signal(false);

@defer (when loaded()) {
  @if (show()) {
    <app-heavy />
  }
}
<!-- @defer: carga el chunk una vez.
     @if: controla la visibilidad. -->`,
      explanation: 'El trigger "when" es de una sola vía: una vez que la condición se vuelve true, el chunk se carga y el componente permanece. Para ocultar/mostrar después de cargar, usa @if dentro del @defer.'
    },
    {
      id: 6,
      title: 'Usar @defer para componentes pequeños',
      wrong: `<!-- ❌ INCORRECTO -->
<!-- Diferir un botón o ícono simple
     agrega overhead de deferred loading
     sin ningún beneficio real de bundle. -->
@defer (on idle) {
  <button class="btn">Click</button>
}
<!-- Un botón tiene 0 KB de impacto en
     el bundle. No vale la pena diferirlo. -->`,
      right: `<!-- ✅ CORRECTO -->
<!-- @defer tiene sentido para componentes
     PESADOS: librerías de gráficas, editores
     de texto, mapas, reproductores de video. -->
@defer (on interaction(showBtn)) {
  <app-rich-text-editor />
} @placeholder (minimum 300ms) {
  <div class="editor-placeholder">
    Haz click para abrir el editor...
  </div>
}`,
      explanation: '@defer agrega overhead: el módulo HTTP adicional, el IntersectionObserver, y la maquinaria de deferred rendering. Solo vale la pena para componentes que realmente impactan el bundle inicial (10KB+).'
    },
  ];
}
