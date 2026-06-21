# Guía Interactiva de `@defer` en Angular

Una aplicación didáctica construida con **Angular 21** que cubre todos los conceptos del bloque `@defer` de carga diferida, con demos en vivo, snippets de código y comparaciones de errores comunes.

---

## Cómo ejecutar

```bash
npm install
npm start
```

Abre el navegador en `http://localhost:4200`

---

## Estructura del proyecto

```
src/app/
├── home/                    Página de inicio con mapa de ejercicios
├── shared/
│   ├── code-block/          Componente para mostrar snippets de código
│   └── heavy-card/          Componente "pesado" reutilizable para demos
└── examples/
    ├── basic-defer/
    ├── placeholder-demo/
    ├── loading-demo/
    ├── error-demo/
    ├── triggers/
    │   ├── on-idle/
    │   ├── on-viewport/
    │   ├── on-interaction/
    │   ├── on-hover/
    │   ├── on-immediate/
    │   ├── on-timer/
    │   └── when-condition/
    ├── prefetch-demo/
    ├── multiple-triggers/
    └── wrong-vs-right/
```

---

## Ejercicios

### `/` — Página de inicio

**Qué muestra:** Un mapa visual con las 14 tarjetas de ejercicios, cada una enlazando a su ruta correspondiente.

**Qué aprendés:** La estructura general de la app y una vista rápida de todos los conceptos de `@defer`.

**Conceptos clave:** Routing con `loadComponent()`, lazy loading de rutas, componentes standalone.

---

### `/basic` — @defer básico

**Qué muestra:** El uso más simple de `@defer` — sin ningún trigger explícito. Un componente diferido (`HeavyContent`) aparece después de un momento.

**Qué aprendés:**
- Que `@defer` sin trigger usa `on idle` por defecto
- Que listar el componente en `imports[]` es suficiente — Angular lo separa automáticamente en un chunk JS independiente
- La diferencia entre bundle inicial y chunk diferido

**Conceptos clave:** `@defer`, `@placeholder`, code splitting automático, `on idle` implícito.

---

### `/placeholder` — Bloque @placeholder

**Qué muestra:** Dos variantes en paralelo: un `@placeholder` sin la opción `minimum` (puede parpadear) y uno con `minimum 1000ms` (efecto shimmer suave garantizado por al menos 1 segundo).

**Qué aprendés:**
- Para qué sirve `@placeholder`: mostrar contenido provisional mientras el diferido espera
- El problema del "flash" de placeholder en conexiones rápidas
- Cómo `minimum Xms` garantiza que el placeholder se vea por al menos X milisegundos

**Conceptos clave:** `@placeholder`, opción `minimum`, efecto shimmer con CSS puro.

---

### `/loading` — Bloque @loading

**Qué muestra:** Un `@defer` con timer de 3 segundos que muestra el bloque `@loading` con spinner. Una línea de tiempo visual explica las fases: placeholder → loading → contenido.

**Qué aprendés:**
- La diferencia entre `@placeholder` y `@loading`:
  - `@placeholder`: se muestra antes de que empiece la descarga
  - `@loading`: se muestra DURANTE la descarga del chunk JS
- La opción `after Xms`: retrasa la aparición del spinner para evitar un parpadeo en conexiones rápidas
- La opción `minimum Xms`: mantiene el spinner visible por al menos X ms para evitar un parpadeo al desaparecer
- Que ambas opciones pueden usarse juntas: `@loading (after 150ms; minimum 600ms)`

**Conceptos clave:** `@loading`, opciones `after` y `minimum`, UX de estados de carga.

---

### `/error` — Bloque @error

**Qué muestra:** Un componente (`ErrorContent`) que lanza un error en `ngOnInit()`. El bloque `@error` lo captura y muestra un mensaje de error estilizado.

**Qué aprendés:**
- Para qué sirve `@error`: capturar fallos durante la carga diferida
- Qué captura `@error`: errores de red (chunk no descargable) + errores en `constructor()` y `ngOnInit()`
- Qué NO captura `@error`: errores de expresiones en la plantilla, errores async dentro del componente, errores en componentes hijos

**Conceptos clave:** `@error`, manejo de fallos de carga, límites de captura de errores.

---

### `/on-idle` — Trigger: on idle

**Qué muestra:** Un `@defer (on idle)` explícito. El componente aparece cuando el navegador no tiene tareas pendientes.

**Qué aprendés:**
- Que `on idle` usa `requestIdleCallback()` internamente
- Que es el trigger por defecto — `@defer { }` es equivalente a `@defer (on idle) { }`
- Cuándo el navegador considera que está "inactivo": sin eventos en cola, sin animaciones, sin scripts bloqueantes

**Conceptos clave:** `on idle`, `requestIdleCallback`, trigger por defecto.

---

### `/on-viewport` — Trigger: on viewport

**Qué muestra:** Una zona de desplazamiento con un elemento centinela azul. Al desplazarse hasta que el centinela entra en pantalla, el componente carga.

**Qué aprendés:**
- Cómo usar variables de plantilla (`#sentinel`) como referencia para el trigger
- Que `on viewport` usa `IntersectionObserver` internamente
- Los requisitos del elemento centinela: debe estar en el flujo normal del documento, visible y desplazable
- Que NO se necesita `@ViewChild` — la referencia de plantilla funciona directamente en el trigger

**Conceptos clave:** `on viewport`, `IntersectionObserver`, variables de plantilla `#ref`, lazy loading below-the-fold.

---

### `/on-interaction` — Trigger: on interaction

**Qué muestra:** Un botón con referencia `#interactionBtn`. Al hacer click o presionar Tab para enfocar el botón, el componente diferido carga.

**Qué aprendés:**
- Que `on interaction` escucha dos eventos: `click` y `focus`
- Que el parámetro es opcional: `@defer (on interaction)` escucha el elemento raíz del propio `@defer`
- Casos de uso: menús desplegables, modales, tooltips que solo se necesitan si el usuario los activa

**Conceptos clave:** `on interaction`, eventos `click` y `focus`, UX de carga bajo demanda.

---

### `/on-hover` — Trigger: on hover

**Qué muestra:** Una zona amarilla con referencia `#hoverZone`. Al pasar el cursor sobre ella, el componente carga.

**Qué aprendés:**
- Que `on hover` escucha el evento `mouseenter` en el elemento referenciado
- Que se activa una sola vez — no se desactiva al mover el cursor fuera
- Que el parámetro es opcional: `@defer (on hover)` escucha el propio `@placeholder`
- Diferencia con `on interaction`: hover es pasivo (no requiere click), ideal para previsualizaciones

**Conceptos clave:** `on hover`, `mouseenter`, carga anticipada, previsualizaciones.

---

### `/on-immediate` — Trigger: on immediate

**Qué muestra:** Un `@defer (on immediate)` que inicia la descarga del chunk en cuanto el componente padre renderiza. Un spinner breve puede aparecer.

**Qué aprendés:**
- Que `on immediate` inicia la descarga de inmediato, pero sigue siendo **asíncrona**
- La diferencia fundamental con una importación normal:
  - Importación normal: el componente está en el bundle inicial (siempre descargado)
  - `on immediate`: el componente está en un chunk separado (descargado después del bundle inicial)
- Por qué usar `on immediate`: reduce el tamaño del bundle inicial sin sacrificar velocidad percibida

**Conceptos clave:** `on immediate`, bundle splitting, diferencia con importación estática.

---

### `/on-timer` — Trigger: on timer

**Qué muestra:** Un `@defer (on timer(5000ms))` con una barra de conteo regresivo animada con CSS puro. El componente carga exactamente a los 5 segundos.

**Qué aprendés:**
- Que `on timer(Xms)` usa `setTimeout()` internamente
- Las unidades aceptadas: `ms` (milisegundos) y `s` (segundos)
- Casos de uso: banners de cookies, chats de soporte, notificaciones no intrusivas
- Cómo sincronizar animaciones CSS con el timer de `@defer`

**Conceptos clave:** `on timer`, `setTimeout`, animaciones CSS sincronizadas, UX de retardo intencional.

---

### `/when` — Trigger: when (condición)

**Qué muestra:** Un input de texto. Al escribir 3 o más caracteres, la condición `isReady()` se vuelve `true` y el componente diferido carga. Al borrar el texto, el componente permanece visible.

**Qué aprendés:**
- Que `when expr` evalúa una expresión en cada ciclo de detección de cambios
- La característica más importante: **es de una sola vía**. Una vez cargado, el componente no se descarga aunque la condición vuelva a `false`
- La diferencia clave con `@if`:
  - `@if`: muestra/oculta y destruye/recrea el componente
  - `when`: carga el chunk una vez y el componente permanece
- El patrón recomendado con Signals: `signal()` + `computed()` + evento `(input)` (sin `FormsModule`)

**Conceptos clave:** `when`, condiciones reactivas, Signals, diferencia entre `when` y `@if`, carga unidireccional.

---

### `/prefetch` — prefetch

**Qué muestra:** Una zona de hover que pre-descarga el chunk, y un botón separado que renderiza el componente. Al pasar el cursor primero y luego hacer click, el componente aparece instantáneamente.

**Qué aprendés:**
- Que `prefetch` y el trigger de render son **completamente independientes**
- `prefetch on hover(zone)`: descarga el JS cuando el cursor entra en la zona
- `when showContent()`: renderiza el componente cuando la condición es `true`
- Si el chunk ya fue pre-descargado, el render es prácticamente instantáneo
- Que `prefetch` acepta los mismos triggers que el render: `on idle`, `on hover`, `on interaction`, `on timer`, `when`, `on immediate`

**Conceptos clave:** `prefetch`, descarga anticipada vs. renderizado, separación de responsabilidades en `@defer`.

---

### `/multiple` — Múltiples triggers

**Qué muestra:** Un demo con `on viewport(sentinel); prefetch on idle`, y snippets de código mostrando otras combinaciones posibles con la sintaxis de punto y coma.

**Qué aprendés:**
- Cómo combinar múltiples triggers en un mismo `@defer` usando `;`
- Que los triggers de render actúan como **OR lógico**: el primero que se cumpla dispara la carga
- Que cada `@defer` puede tener: muchos triggers de render + un trigger de prefetch
- Ejemplos prácticos: `on idle; on timer(3000ms)`, `on interaction(btn); on viewport(el)`

**Conceptos clave:** Sintaxis `;`, OR lógico entre triggers, combinaciones de prefetch y render.

---

### `/wrong-vs-right` — Errores comunes

**Qué muestra:** 6 pares de tarjetas rojo/verde con el código incorrecto y el correcto lado a lado, con una explicación de por qué cada error es problemático.

**Qué aprendés:**

1. **`*ngIf` vs `@defer`**: `*ngIf` solo oculta el DOM — el JS ya está descargado. Solo `@defer` hace code splitting real.

2. **Sin `@placeholder`**: Dejar el espacio vacío mientras carga confunde al usuario. Siempre proporciona feedback visual.

3. **`@error` no captura errores de plantilla**: `@error` tiene un alcance limitado — solo errores de red y de `ngOnInit`/`constructor`.

4. **Centinela oculto por `overflow:hidden`**: `IntersectionObserver` requiere que el elemento esté en el flujo visible del documento.

5. **`when` no desactiva el componente**: Una vez cargado, permanece. Para ocultar/mostrar después, combinar con `@if` dentro del `@defer`.

6. **`@defer` para componentes pequeños**: El overhead de deferred loading no vale la pena para botones o íconos. Úsalo para componentes verdaderamente pesados (gráficas, editores, mapas).

**Conceptos clave:** Errores frecuentes, anti-patrones, mejores prácticas de `@defer`.

---

## Tecnologías

| Herramienta | Versión | Rol |
|-------------|---------|-----|
| Angular | 21.2.0 | Framework principal |
| TypeScript | 5.9 | Lenguaje de programación |
| Vitest | 4.0 | Testing unitario |
| Google Fonts | — | Caveat + Nunito |

## Scripts

```bash
npm start      # Servidor de desarrollo en localhost:4200
npm run build  # Build de producción en /dist
npm test       # Ejecutar tests con Vitest
```



### Explicacion de key()
porque cada parte tiene el key() ? para que es ? pregunta si es par o impar.. pero para que  ?

Es un truco para poder reiniciar el bloque @defer.

El problema
Una vez que @defer carga su contenido, Angular lo memoriza — no vuelve a pasar por @placeholder ni @loading. No existe un API de "reset" para @defer.

La solución con key()

reset(): void {
  this.key.update(k => k + 1);  // 0 → 1 → 2 → 3 ...
}

@if (key() % 2 === 0) {
  @defer ...  <!-- instancia A -->
} @else {
  @defer ...  <!-- instancia B (idéntica) -->
}
Cada vez que pulsas Reiniciar:

key	key % 2	Qué hace Angular
0	0 (par)	Renderiza instancia A
1	1 (impar)	Destruye A, crea instancia B desde cero
2	0 (par)	Destruye B, crea instancia A desde cero
3	1 (impar)	Destruye A, crea instancia B desde cero
Cuando Angular destruye y recrea el bloque, el @defer arranca limpio: vuelve a @placeholder, luego espera el timer, luego muestra @loading, etc.

Sin este truco, al pulsar Reiniciar el contenido ya cargado seguiría visible — no habría demo que ver.

Los dos bloques @if / @else son 100% idénticos; solo existen para tener entre qué alternar.