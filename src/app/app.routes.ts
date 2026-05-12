import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then((m) => m.HomePage),
    title: 'Zefiro Terrace — Residences in Shëngjin'
  },
  {
    path: 'residences',
    loadComponent: () =>
      import('./pages/residences/residences').then((m) => m.ResidencesPage),
    title: 'Residences — Zefiro Terrace'
  },
  {
    path: 'architecture',
    loadComponent: () =>
      import('./pages/architecture/architecture').then((m) => m.ArchitecturePage),
    title: 'Architecture — Zefiro Terrace'
  },
  {
    path: 'location',
    loadComponent: () =>
      import('./pages/location/location').then((m) => m.LocationPage),
    title: 'Location — Zefiro Terrace'
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact').then((m) => m.ContactPage),
    title: 'Contact — Zefiro Terrace'
  },
  { path: '**', redirectTo: '' }
];
