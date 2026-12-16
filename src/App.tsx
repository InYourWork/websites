import { useEffect } from 'react';
import { APP_MARKUP } from './appMarkup';
import { initEmberWick } from './three/HeroScene';
import { SdkProvider } from './integrations/SdkProvider';

export default function App() {
  // Mount the imperative three.js scene after the DOM shell is committed.
  useEffect(() => { initEmberWick(); }, []);
  // The hero uses a fixed DOM that the scene animates; injecting it once keeps
  // React out of the 60fps render loop and preserves the exact original DOM.
  // SdkProvider shares the single in-memory integration adapter across the tree.
  return (
    <SdkProvider>
      <div id="app-root" dangerouslySetInnerHTML={{ __html: APP_MARKUP }} />
    </SdkProvider>
  );
}
