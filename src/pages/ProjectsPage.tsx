import { Projects } from "../sections/Projects";
import { PageHero } from "../components/PageHero";
import { site } from "../content";

export function ProjectsPage() {
  // Reuse a real wisteria photograph already credited for the collection hero band.
  // 复用一张已登记来源的紫藤实拍图作为集合页 hero。
  const heroItem =
    site.work.items.find((item) => item.id === "flower-valley") ??
    site.work.items[0];
  return (
    <>
      <PageHero
        eyebrow={site.work.eyebrow}
        title={site.work.pageTitle}
        lead={site.work.intro}
        image={heroItem.image}
        imageAlt={heroItem.imageAlt}
      />
      <Projects collection />
    </>
  );
}
