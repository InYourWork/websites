import { site } from "../content";
import { Vineyard } from "../sections/Vineyard";
import { Services } from "../sections/Services";
import { Faq } from "../sections/Faq";

export function VineyardPage() {
  return (
    <>
      <div className="container page-title">
        <p className="eyebrow">{site.brand.name}</p>
        <h1>{site.vineyard.pageTitle}</h1>
      </div>
      <div className="page-flow">
        <Vineyard />
        <Services />
        <Faq />
      </div>
    </>
  );
}
