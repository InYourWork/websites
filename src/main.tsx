import React from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { I18nProvider } from "./i18n";
import { CommerceAppProvider } from "./commerce";
import { DEFAULT_LANG, LANGS } from "./data/i18n";
import { localePrefix, siteRoot } from "./content/routes";
import type { Lang } from "./content/types";
import "./styles/global.css";
const lang = (document.documentElement.dataset.locale ?? DEFAULT_LANG) as Lang;
if (!LANGS.some((x) => x.code === lang))
  throw new Error("Unsupported page language");
hydrateRoot(
  document.getElementById("root")!,
  <React.StrictMode>
    <BrowserRouter basename={siteRoot() + localePrefix(lang)}>
      <I18nProvider initialLang={lang}>
        <CommerceAppProvider>
          <App />
        </CommerceAppProvider>
      </I18nProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
