import { Routes } from '@angular/router';
import { sections } from './cv/sections';

const cvPage = () => import('./cv/cv-page').then((module) => module.CvPage);

export const routes: Routes = [
  { path: '', loadComponent: cvPage },
  ...sections.map((section) => ({
    path: section.path,
    loadComponent: cvPage,
  })),
  { path: '**', redirectTo: '' },
];
