import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="page">
      <div className="page-nav"><Header /></div>
      <main className="page-body">{children}</main>
      <Footer />
    </div>
  );
}
