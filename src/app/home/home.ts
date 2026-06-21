import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  readonly sections = [
    { title: '@defer básico',       route: '/basic',          color: 'blue',   icon: '⏳', desc: 'Carga diferida por defecto — trigger on idle implícito' },
    { title: '@placeholder',        route: '/placeholder',    color: 'yellow', icon: '📋', desc: 'Contenido visible mientras el bloque diferido espera' },
    { title: '@loading',            route: '/loading',        color: 'orange', icon: '⏱️', desc: 'Bloque de carga con opciones after y minimum' },
    { title: '@error',              route: '/error',          color: 'red',    icon: '💥', desc: 'Captura errores durante la carga del chunk diferido' },
    { title: 'on idle',             route: '/on-idle',        color: 'green',  icon: '😴', desc: 'Carga cuando el navegador no tiene tareas pendientes' },
    { title: 'on viewport',         route: '/on-viewport',    color: 'blue',   icon: '👁️', desc: 'Carga cuando el elemento entra en la pantalla' },
    { title: 'on interaction',      route: '/on-interaction', color: 'purple', icon: '👆', desc: 'Carga al hacer click o enfocar un elemento' },
    { title: 'on hover',            route: '/on-hover',       color: 'orange', icon: '🖱️', desc: 'Carga cuando el cursor pasa sobre un elemento' },
    { title: 'on immediate',        route: '/on-immediate',   color: 'red',    icon: '⚡', desc: 'Carga de inmediato pero de forma asíncrona' },
    { title: 'on timer',            route: '/on-timer',       color: 'yellow', icon: '⏰', desc: 'Carga después de un tiempo específico en milisegundos' },
    { title: 'when (condición)',     route: '/when',           color: 'green',  icon: '✅', desc: 'Carga cuando una expresión booleana se vuelve true' },
    { title: 'prefetch',            route: '/prefetch',       color: 'blue',   icon: '⬇️', desc: 'Descarga el JS antes de que el trigger de render se active' },
    { title: 'Múltiples triggers',  route: '/multiple',       color: 'purple', icon: '🔀', desc: 'Combinando trigger de render y prefetch en el mismo bloque' },
    { title: 'Errores comunes',     route: '/wrong-vs-right', color: 'red',    icon: '⚠️', desc: 'La forma incorrecta vs la correcta: 6 errores frecuentes' },
  ];
}
