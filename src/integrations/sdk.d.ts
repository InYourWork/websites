// Ambient types for the plain-JS SDK adapter (src/integrations/sdk.js).
// The build (vite/esbuild) uses the .js; these types are for editor/tsc clarity only.

export interface SdkOrderItem {
  key: string;
  name?: string;
  qty?: number;
  price?: number;
  variant?: string;
}

export interface SdkOrderPayload {
  items?: SdkOrderItem[];
  subtotal?: number;
  currency?: string;
  customer?: { email?: string; name?: string; address?: string; city?: string; postalCode?: string };
  totals?: { subtotal?: number; shipping?: number; tax?: number; total?: number };
  [k: string]: unknown;
}

export interface SdkResult {
  ok: boolean;
  unconfigured?: boolean;
  channel: 'local' | 'backend';
  path?: string;
  status?: number;
  message?: string;
  error?: string;
  data?: unknown;
}

export interface SdkEventResult {
  ok: boolean;
  local: boolean;
  name: string;
}

export interface SdkConfig {
  enabled: boolean;
  endpoint: string | null;
  tokenKey: string;
}

export interface EmberWickSdk {
  events: Array<{ name: string; properties: Record<string, unknown>; at: number }>;
  submitOrder(payload?: SdkOrderPayload): Promise<SdkResult>;
  submitInquiry(payload?: SdkOrderPayload): Promise<SdkResult>;
  trackEvent(name: string, properties?: Record<string, unknown>): SdkEventResult;
  trackPageView(route: string): SdkEventResult;
  getEventCount(): number;
}

export declare const sdkConfig: SdkConfig;
export declare function getSdk(): EmberWickSdk;
declare const _default: new (cfg: SdkConfig) => EmberWickSdk;
export default _default;
