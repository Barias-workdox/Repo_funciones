import type { ReactNode } from 'react';

// TODO: Uncomment when @webdoxclm/design-system is installed
// import { DesignSystemProvider } from '@webdoxclm/design-system/contexts/design-system-provider';
// import { lightTheme } from '@webdoxclm/design-system/themes';
// import '@webdoxclm/design-system/themes/global.css';
// import { Client as Styletron } from 'styletron-engine-monolithic';
// const engine = new Styletron();

export function DesignSystemWrapper({ children }: { children: ReactNode }) {
  // TODO: Replace with DesignSystemProvider when package is available
  // return (
  //   <DesignSystemProvider theme={lightTheme} locale="es" engine={engine}>
  //     {children}
  //   </DesignSystemProvider>
  // );
  return <>{children}</>;
}
