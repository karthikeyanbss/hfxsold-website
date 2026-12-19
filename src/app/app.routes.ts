import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home').then((m) => m.Home), title: 'Karthikeyan Baskaran · REALTOR®' },
  { path: 'services', loadComponent: () => import('./pages/services').then((m) => m.Services), title: 'Services & Booking · Karthikeyan Baskaran' },
  { path: 'contact', loadComponent: () => import('./pages/contact').then((m) => m.Contact), title: 'Contact · Karthikeyan Baskaran' },
  { path: 'thank-you', loadComponent: () => import('./pages/thank-you').then((m) => m.ThankYou), title: 'Thank you · Karthikeyan Baskaran' },
  { path: '**', redirectTo: '' },
];
