// Static DOM shell, composed from per-page markup modules under src/pages/.
// The concatenation order below is the exact original sequence, so the injected
// DOM is byte-identical to the previous single-file shell. The three.js engine
// (HeroScene) binds to these ids and drives every section with CSS class toggles.
import { PAGE_MARKUPS } from './pages';

export const APP_MARKUP = PAGE_MARKUPS.join('');
