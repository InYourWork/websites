import { useEffect } from 'react';
import { AppProvider } from './app/store';
import { useRoute } from './app/useRoute';
import { HomeEngine } from './components/HomeEngine';
import { PageShell } from './components/PageShell';
import { ShopPage } from './pages/ShopPage';
import { ReadPage } from './pages/ReadPage';
import { StoresPage } from './pages/StoresPage';
import { SearchPage } from './pages/SearchPage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { setTitle, bindTitleResolver } from './router';
import { bootI18n, t } from './three/i18n';

function Router() {
  const route = useRoute();
  const isContent = route.name !== 'home' && route.name !== 'browse';

  useEffect(() => {
    document.documentElement.classList.toggle('route-page', isContent);
    if (route.name !== 'product') setTitle(route);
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
      {!isContent && <HomeEngine />}
      {isContent && <PageShell>{page}</PageShell>}
    </>
  );
}

export default function App() {
  bindTitleResolver(t);
  bootI18n();
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
