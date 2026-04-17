import type { LazyExoticComponent, ComponentType } from 'react';

export type Category = 'funciones' | 'exploraciones';

export interface PageEntry {
  path: string;
  label: string;
  category: Category;
  useDesignSystem: boolean;
  component: LazyExoticComponent<ComponentType>;
}
