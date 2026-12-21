import { site, page } from "./content";
import { Header } from "./components/Header";
import { Contact } from "./sections/Contact";
import registry from "./pages/registry.json";
import { components } from "./pages/components";
export function App() {
  const definition = registry.find((item) => item.id === page);
  const Page = definition && components[definition.component];
  if (!Page) throw new Error(`Missing page component: ${page}`);
  // The home page is the canopy alone: it carries its own floating wordmark, navigation
  // and call to action, and it shows no contact block and no footer.
  // 首页只有花廊：自带悬浮字标、导航与行动按钮，不含「联系预订」区块，也不含页脚。
  const bare = page === "home";
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        {site.ui.skip}
      </a>
      {bare ? null : <Header />}
      <main id="main">
        <Page />
        {bare ? null : <Contact />}
      </main>
    </div>
  );
}
