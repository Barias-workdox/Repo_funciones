import { lazy } from 'react';
import type { PageEntry } from './types';

export const pages: PageEntry[] = [
  {
    path: 'folio-inteligente',
    label: 'Folio Inteligente',
    category: 'funciones',
    useDesignSystem: false,
    component: lazy(() => import('./pages/funciones/FolioInteligente')),
  },
];
