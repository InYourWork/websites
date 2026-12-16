import business from "./content/business.json";
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import App from "./App";
import { I18nProvider } from "./i18n";
import { CommerceAppProvider } from "./commerce";
import { DICT, LANGS } from "./data/i18n";
import { localePrefix } from "./content/routes";
import registry from "./pages/registry.json";
export function renderPages() {
  return LANGS.flatMap((entry) => {
    const t = DICT[entry.code];
    return registry.flatMap((route) => {
      const records = route.path.includes(":id") ? t.prints : [null];
      return records.map((record) => {
        const routePath = route.path.replace(":id", record?.id ?? "");
        const path = localePrefix(entry.code) + routePath.slice(1);
        const title = record?.title ?? String(t[route.title as keyof typeof t]);
        const html = renderToString(
          <StaticRouter location={routePath}>
            <I18nProvider initialLang={entry.code}>
              <CommerceAppProvider>
                <App />
              </CommerceAppProvider>
            </I18nProvider>
          </StaticRouter>,
        );
        return {
          path,
          html,
          title: `${title} | ${business.brandName}`,
          description: record?.description ?? t.metaDescription,
          locale: entry.code,
          lang: entry.code,
        };
      });
    });
  });
}
