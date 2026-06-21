import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly navLinks = [
    { path: '/',               label: '🏠 Inicio',             exact: true  },
    { path: '/basic',          label: '@defer básico',         exact: false },
    { path: '/placeholder',    label: '@placeholder',          exact: false },
    { path: '/loading',        label: '@loading',              exact: false },
    { path: '/error',          label: '@error',                exact: false },
    { path: '/on-idle',        label: 'on idle',               exact: false },
    { path: '/on-viewport',    label: 'on viewport',           exact: false },
    { path: '/on-interaction', label: 'on interaction',        exact: false },
    { path: '/on-hover',       label: 'on hover',              exact: false },
    { path: '/on-immediate',   label: 'on immediate',          exact: false },
    { path: '/on-timer',       label: 'on timer',              exact: false },
    { path: '/when',           label: 'when',                  exact: false },
    { path: '/prefetch',       label: 'prefetch',              exact: false },
    { path: '/multiple',       label: 'múltiples triggers',    exact: false },
    { path: '/wrong-vs-right', label: '⚠️ Errores comunes',   exact: false },
  ];
}
