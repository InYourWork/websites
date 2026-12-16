import business from "./content/business.json";
import { pagePath } from "./content/routes";
import React, { useEffect } from "react";
import {
  Routes,
  Route,
  useNavigate,
  useLocation,
  matchPath,
} from "react-router-dom";
import registry from "./pages/registry.json";
import { components } from "./pages/components";
import NotFoundPage from "./pages/NotFoundPage";
import Nav from "./components/Nav";
import CartDrawer from "./components/CartDrawer";
import { useI18n } from "./i18n";
import { useCommerce } from "./commerce";
import { UiProvider, useUi } from "./ui";

export default function App() {
  return (
    <UiProvider>
      <Shell />
    </UiProvider>
  );
}

function Shell() {
  const { wish, t } = useI18n();
  const commerce = useCommerce();
  const navigate = useNavigate();
  const location = useLocation();
  const { openCart, closeCart } = useUi();

  const pathname = location.pathname.replace(/\/$/, "") || "/";
  useEffect(() => {
    const entry = registry.find((route) =>
      matchPath(route.path, location.pathname),
    );
    const id = entry
      ? matchPath(entry.path, location.pathname)?.params.id
      : undefined;
    const record =
      id === undefined ? undefined : t.prints.find((p) => p.id === id);
    const title =
      record?.title ??
      (entry ? String(t[entry.title as keyof typeof t]) : t.notFound);
    document.title = `${title} | ${business.brandName}`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", record?.description ?? t.metaDescription);
  }, [location.pathname, t]);
  const onGallery = !!matchPath(pagePath("home"), location.pathname);
  const onSearch = (q: string) =>
    navigate(
      q.trim()
        ? `${pagePath("shop")}?q=${encodeURIComponent(q)}`
        : pagePath("shop"),
      {
        replace: true,
      },
    );

  // Keep the checkout page free of the bag overlay. / 结账页不叠加购物袋抽屉。
  useEffect(() => {
    if (!!matchPath(pagePath("cart"), location.pathname)) closeCart();
  }, [pathname, closeCart]);

  const onBag = () => {
    if (!!matchPath(pagePath("cart"), location.pathname))
      navigate(pagePath("cart"));
    else openCart();
  };

  return (
    <>
      <Nav
        scrolled={!onGallery}
        bagCount={commerce.count}
        wishCount={wish.length}
        onNav={(target) => {
          if (target === "list") navigate(pagePath("shop"));
          else if (target === "gallery") navigate(pagePath("home"));
        }}
        onBag={onBag}
        onLogo={() => navigate(pagePath("home"))}
        onSearch={onSearch}
        onOpenWishlist={() => navigate(pagePath("wishlist"))}
      />

      <Routes>
        {registry.map((entry) => {
          const Page = components[entry.id];
          return <Route key={entry.id} path={entry.path} element={<Page />} />;
        })}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <CartDrawer />
    </>
  );
}
