import { useEffect } from 'react';
import { AppProvider } from './app/store';
import { useRoute } from './app/useRoute';
import { HomeEngine } from './app/components/HomeEngine';
import { PageShell } from './app/components/PageShell';
import { ShopPage } from './app/pages/ShopPage';
import { ReadPage } from './app/pages/ReadPage';
import { StoresPage } from './app/pages/StoresPage';
import { SearchPage } from './app/pages/SearchPage';
import { ProductPage } from './app/pages/ProductPage';
import { CartPage } from './app/pages/CartPage';
import { CheckoutPage } from './app/pages/CheckoutPage';
import { setTitle, bindTitleResolver } from './router';
import { bootI18n, t } from './three/i18n';

// Route-driven app. The home 3D engine is mounted persistently (scene never reloads)
// but visually hidden while any content route is active; each content route renders its
// own real React page component inside a shared Header/Footer shell — this is the
// "normal pages" structure the previous single-container overlay lacked.
function Router() {
  const route = useRoute();
  const isContent = route.name !== 'home' && route.name !== 'browse';

  useEffect(() => {
    // Toggle the class that hides the 3D layer and lets the page own scroll.
    document.documentElement.classList.toggle('route-page', isContent);
    setTitle(route);
    const pg = document.querySelector('.page');
    if (pg) pg.scrollTop = 0;
    window.scrollTo(0, 0);
  }, [route.name, route.key, isContent]);

  let page = null;
  switch (route.name) {
    case 'list': page = <ShopPage />; break;
    case 'product': page = <ProductPage k={route.key || ''} />; break;
    case 'read': page = <ReadPage />; break;
    case 'stores': page = <StoresPage />; break;
    case 'search': page = <SearchPage />; break;
    case 'cart': page = <CartPage />; break;
    case 'checkout': page = <CheckoutPage />; break;
    default: page = null;
  }

  return (
    <>
      <HomeEngine />
      {isContent && <PageShell>{page}</PageShell>}
    </>
  );
}

export default function App() {
  // Boot the persisted language and the <title> resolver once, before first paint.
  bindTitleResolver(t);
  bootI18n();
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
