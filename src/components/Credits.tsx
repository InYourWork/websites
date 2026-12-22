import { site } from "../content";
import assetCredits from "../../ASSET-CREDITS.json";

const CREDITS = assetCredits
  .filter((entry) => entry.license === "Pexels License")
  .map((entry) => ({
    file: entry.file.split("/").pop(),
    author: entry.author,
    url: entry.source,
  }));

export function Credits() {
  return (
    <div className="credits" data-reveal="">
      <p className="credits__title">{site.ui.creditsTitle}</p>
      <p className="credits__note">{site.ui.creditsNote}</p>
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
