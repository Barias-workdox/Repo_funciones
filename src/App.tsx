import { Suspense, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar/Sidebar';
import { DesignSystemWrapper } from './components/DesignSystemWrapper';
import { pages } from './registry';
import styles from './app.module.css';

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className={styles.shell}>
      <Sidebar
        pages={pages}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((prev) => !prev)}
      />
      <main className={styles.content}>
        <Suspense fallback={<div>Cargando...</div>}>
          <Routes>
            {pages.map((page) => (
              <Route
                key={page.path}
                path={page.path}
                element={
                  page.useDesignSystem ? (
                    <DesignSystemWrapper>
                      <page.component />
                    </DesignSystemWrapper>
                  ) : (
                    <page.component />
                  )
                }
              />
            ))}
            <Route path="*" element={<Navigate to={pages[0].path} replace />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}
