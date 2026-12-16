import { PRINTS } from "../data/gallery";
import { useI18n } from "../i18n";
export function usePrints() {
  const { t } = useI18n();
  return PRINTS.map((p, i) => ({
    ...p,
    t: t.prints[i].title,
    desc: t.prints[i].description,
  }));
}
