import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home').then(m => m.Home)
  },
  {
    path: 'basic',
    loadComponent: () => import('./examples/basic-defer/basic-defer').then(m => m.BasicDefer)
  },
  {
    path: 'placeholder',
    loadComponent: () => import('./examples/placeholder-demo/placeholder-demo').then(m => m.PlaceholderDemo)
  },
  {
    path: 'loading',
    loadComponent: () => import('./examples/loading-demo/loading-demo').then(m => m.LoadingDemo)
  },
  {
    path: 'error',
    loadComponent: () => import('./examples/error-demo/error-demo').then(m => m.ErrorDemo)
  },
  {
    path: 'on-idle',
    loadComponent: () => import('./examples/triggers/on-idle/on-idle').then(m => m.OnIdle)
  },
  {
    path: 'on-viewport',
    loadComponent: () => import('./examples/triggers/on-viewport/on-viewport').then(m => m.OnViewport)
  },
  {
    path: 'on-interaction',
    loadComponent: () => import('./examples/triggers/on-interaction/on-interaction').then(m => m.OnInteraction)
  },
  {
    path: 'on-hover',
    loadComponent: () => import('./examples/triggers/on-hover/on-hover').then(m => m.OnHover)
  },
  {
    path: 'on-immediate',
    loadComponent: () => import('./examples/triggers/on-immediate/on-immediate').then(m => m.OnImmediate)
  },
  {
    path: 'on-timer',
    loadComponent: () => import('./examples/triggers/on-timer/on-timer').then(m => m.OnTimer)
  },
  {
    path: 'when',
    loadComponent: () => import('./examples/triggers/when-condition/when-condition').then(m => m.WhenCondition)
  },
  {
    path: 'prefetch',
    loadComponent: () => import('./examples/prefetch-demo/prefetch-demo').then(m => m.PrefetchDemo)
  },
  {
    path: 'multiple',
    loadComponent: () => import('./examples/multiple-triggers/multiple-triggers').then(m => m.MultipleTriggers)
  },
  {
    path: 'wrong-vs-right',
    loadComponent: () => import('./examples/wrong-vs-right/wrong-vs-right').then(m => m.WrongVsRight)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
