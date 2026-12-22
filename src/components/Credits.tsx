/* Public photography credits / 站点图片来源区块.
   Provenance is factual, so the list is language-neutral (author + source page).
   Recorded here as a real HTML block rather than a raw .md asset so it renders in the
   static build. Full machine-readable provenance also ships in ASSET-CREDITS.json.
   来源信息为事实性内容，列表与语言无关（作者 + 来源页）。以真实 HTML 区块呈现，
   而非 public 下的原始 .md 资源，便于静态构建渲染；完整来源记录同时保存在 ASSET-CREDITS.json。 */
const CREDITS: Array<{ file: string; author: string; url: string }> = [
  {
    file: "story-hero.jpg",
    author: "Mohamed B.",
    url: "https://www.pexels.com/photo/serene-garden-path-with-wisteria-canopy-32140869/",
  },
  {
    file: "story-act1.jpg",
    author: "Aysegul Aytoren",
    url: "https://www.pexels.com/photo/purple-flowers-on-branches-16939997/",
  },
  {
    file: "story-act2.jpg",
    author: "leeloothefirst",
    url: "https://www.pexels.com/photo/hanging-purple-chinese-wisteria-flowers-5237389/",
  },
  {
    file: "story-act3.jpg",
    author: "Anita Dombi",
    url: "https://www.pexels.com/photo/vibrant-purple-wisteria-blooms-on-vine-36753152/",
  },
  {
    file: "story-act4.jpg",
    author: "mh92",
    url: "https://www.pexels.com/photo/a-park-in-city-with-hanging-wisteria-flowers-7841742/",
  },
  {
    file: "story-kawachi.jpg",
    author: "Suki Lee",
    url: "https://www.pexels.com/photo/kawachi-wisteria-garden-in-japan-17892591/",
  },
  {
    file: "vineyard-hero.jpg",
    author: "tugba",
    url: "https://www.pexels.com/photo/flowers-above-path-14030372/",
  },
  {
    file: "visit-hero.jpg",
    author: "Mohamed B.",
    url: "https://www.pexels.com/photo/peaceful-garden-path-with-blooming-wisteria-37784076/",
  },
  {
    file: "project-urban.jpg",
    author: "ekrulila",
    url: "https://www.pexels.com/photo/relaxing-outdoor-scene-with-wisteria-blooms-34080248/",
  },
  {
    file: "project-courtyard.jpg",
    author: "Gang Liang",
    url: "https://www.pexels.com/photo/wisteria-vine-blooming-against-white-wall-37158142/",
  },
  {
    file: "project-valley.jpg",
    author: "Nati",
    url: "https://www.pexels.com/photo/hanging-wisteria-vines-with-white-and-purple-flowers-16375263/",
  },
  {
    file: "project-installation.jpg",
    author: "Budget Bizar",
    url: "https://www.pexels.com/photo/purple-wisteria-flowers-21938200/",
  },
  {
    file: "project-vertical.jpg",
    author: "Jeremy Wong",
    url: "https://www.pexels.com/photo/vibrant-wisteria-blooms-in-springtime-39647839/",
  },
];

export function Credits() {
  return (
    <div className="credits" data-reveal="">
      <p className="credits__title">图片来源 · Photography</p>
      <p className="credits__note">
        实拍图来自{" "}
        <a href="https://www.pexels.com/" rel="noreferrer noopener">
          Pexels
        </a>
        ，遵循{" "}
        <a href="https://www.pexels.com/license/" rel="noreferrer noopener">
          Pexels License
        </a>
        （可免费商用、无需强制署名）；均为图库素材，并非本站虚构品牌的真实团队、产品或场地。
        <br />
        Stock photographs from Pexels under the Pexels License; illustrative
        imagery, not the fictional brand's real team, products or premises.
      </p>
      <ul className="credits__list">
        {CREDITS.map((c) => (
          <li key={c.file}>
            <a href={c.url} rel="noreferrer noopener">
              {c.author}
            </a>
            <span> · {c.file}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
