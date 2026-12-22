import { asset } from "../content";

/* Page-level illustrated hero band: a full-bleed wisteria photograph under a soft
   gradient scrim, with a slow Ken-Burns breathing and a scroll parallax applied via
   data-parallax (handled globally in App). The single page heading sits here so each
   page keeps exactly one <h1>.
   页面级大图 hero：紫藤实拍铺满、叠淡彩渐变遮罩，缓慢 Ken-Burns 呼吸并由 App 统一
   施加滚动视差。整页唯一的标题放在这里，保证每页只有一个 <h1>。 */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  tall = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image: string;
  imageAlt: string;
  tall?: boolean;
}) {
  return (
    <section className={tall ? "page-hero story-hero" : "page-hero"}>
      <div className="page-hero__media" data-parallax="">
        <img
          className="page-hero__img"
          src={asset(image)}
          alt={imageAlt}
          decoding="async"
        />
      </div>
      <div className="page-hero__scrim" aria-hidden="true" />
      <div className="page-hero__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-hero__title">{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
      </div>
    </section>
  );
}
