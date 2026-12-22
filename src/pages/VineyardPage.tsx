import { site } from "../content";
import { PageHero } from "../components/PageHero";
import { Vineyard } from "../sections/Vineyard";
import { Services } from "../sections/Services";
import { Faq } from "../sections/Faq";

export function VineyardPage() {
  return (
    <>
      <PageHero
        eyebrow={site.vineyard.eyebrow}
        title={site.vineyard.pageTitle}
        lead={site.vineyard.intro}
        image={site.vineyard.hero.image}
        imageAlt={site.vineyard.hero.imageAlt}
      />
      <div className="page-flow vineyard-page">
        <Vineyard />
        <Services />
        <Faq />
      </div>
    </>
  );
}
