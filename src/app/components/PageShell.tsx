// Shared chrome for the React content pages: a fixed full-viewport scroll container
// with a sticky header and a footer, rendered ABOVE the (hidden) home 3D layer. Each
// routed page is a real component inside this shell — this is what makes navigation
// behave like separate pages instead of a single container toggling classes.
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
