// Home layer: the existing imperative three.js hero (horizontal axis, browse
// add-to-basket, model framing) rendered into the same fixed DOM it expects, then
// initialised exactly once via initEmberWick(). It stays mounted for the whole app
// lifetime so the WebGL scene never reloads; when the user navigates to a content
// page the host hides this layer (a `route-page` class on <html>) instead of
// unmounting it, preserving every tuned detail and all scene state.
import { useEffect } from 'react';
import { APP_MARKUP } from '../../appMarkup';
import { initEmberWick } from '../../three/HeroScene';

export function HomeEngine() {
  useEffect(() => {
    // Guarded internally (window.__EW_INIT__); safe to call on every mount tick.
    initEmberWick();
  }, []);
  // dangerouslySetInnerHTML keeps the exact DOM the scene was tuned against; React
  // never re-renders these nodes, so no reconciliation can disturb the animation.
  return <div id="home-layer" dangerouslySetInnerHTML={{ __html: APP_MARKUP }} />;
}
