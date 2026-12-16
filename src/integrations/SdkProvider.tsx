import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { getSdk, type EmberWickSdk } from '../integrations/sdk';

// Shares the single in-memory SDK adapter across the React tree.
// The imperative 3D storefront (src/three/HeroScene.ts) also calls getSdk() directly,
// so both paths hit the SAME buffered singleton -- no duplicate state.
const SdkContext = createContext<EmberWickSdk | null>(null);

export function SdkProvider({ children }: { children: ReactNode }) {
  const sdk = useMemo(() => getSdk(), []);
  return <SdkContext.Provider value={sdk}>{children}</SdkContext.Provider>;
}

export function useSdk(): EmberWickSdk {
  const sdk = useContext(SdkContext);
  // Fall back to the module singleton so a component outside the provider still works.
  return sdk ?? getSdk();
}
