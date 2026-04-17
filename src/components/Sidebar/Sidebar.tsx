import { NavLink } from 'react-router-dom';
import type { PageEntry, Category } from '../../types';
import styles from './Sidebar.module.css';

const categoryLabels: Record<Category, string> = {
  funciones: 'Funciones',
  exploraciones: 'Exploraciones',
};

const categoryOrder: Category[] = ['funciones', 'exploraciones'];

function groupBy(items: PageEntry[]): Record<Category, PageEntry[]> {
  const groups: Record<Category, PageEntry[]> = {
    funciones: [],
    exploraciones: [],
  };
  for (const item of items) {
    groups[item.category].push(item);
  }
  return groups;
}

interface SidebarProps {
  pages: PageEntry[];
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ pages, collapsed, onToggle }: SidebarProps) {
  const grouped = groupBy(pages);

  return (
    <nav className={`${styles.sidebar} ${collapsed ? styles.sidebarCollapsed : ''}`}>
      <div className={styles.header}>
        {!collapsed && <h1 className={styles.title}>Repo Funciones</h1>}
        <button
          className={styles.toggleBtn}
          onClick={onToggle}
          title={collapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
        >
          {collapsed ? '\u00BB' : '\u00AB'}
        </button>
      </div>
      {categoryOrder.map((cat) => {
        const items = grouped[cat];
        if (items.length === 0) return null;
        return (
          <section key={cat} className={styles.section}>
            {!collapsed && (
              <h2 className={styles.categoryTitle}>{categoryLabels[cat]}</h2>
            )}
            {collapsed && <div className={styles.divider} />}
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `${styles.link} ${isActive ? styles.linkActive : ''} ${collapsed ? styles.linkCollapsed : ''}`
                    }
                    title={collapsed ? item.label : undefined}
                  >
                    <span className={styles.linkInitial}>
                      {item.label.charAt(0).toUpperCase()}
                    </span>
                    {!collapsed && (
                      <>
                        <span className={styles.linkText}>{item.label}</span>
                        {item.useDesignSystem && (
                          <span className={styles.badge}>DS</span>
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </nav>
  );
}
