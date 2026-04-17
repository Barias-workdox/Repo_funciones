import type { ReactNode } from 'react';

export interface Tab {
  id: string;
  label: string;
}

interface PageHeaderProps {
  title: string;
  tabs?: Tab[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  children?: ReactNode;
}

const BRAND = '#334199';
const TEXT_SECONDARY = '#52617A';
const BORDER = '#E0E3EB';

export function PageHeader({ title, tabs, activeTab, onTabChange }: PageHeaderProps) {
  return (
    <div
      style={{
        background: '#FFFFFF',
        padding: '20px 32px 0',
        borderBottom: `1px solid ${BORDER}`,
        margin: '-32px -40px 28px',
      }}
    >
      <h1 style={{ fontSize: 16, fontWeight: 600, color: '#171A1C', margin: '0 0 20px' }}>
        {title}
      </h1>
      {tabs && tabs.length > 0 && (
        <div style={{ display: 'flex', gap: 0 }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange?.(tab.id)}
              style={{
                padding: '10px 24px',
                fontSize: 14,
                fontWeight: activeTab === tab.id ? 600 : 400,
                color: activeTab === tab.id ? BRAND : TEXT_SECONDARY,
                background: 'none',
                border: 'none',
                borderBottom:
                  activeTab === tab.id
                    ? `2px solid ${BRAND}`
                    : '2px solid transparent',
                cursor: 'pointer',
                transition: 'all 0.15s',
                marginBottom: -1,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
