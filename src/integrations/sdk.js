// Optional order API adapter; disabled until configured. Never use service credentials here.
// 可选订单 API 适配器，配置前保持禁用。此处不得使用服务端凭据。

export const sdkConfig = {
  // No backend configured yet -> all requests stay local / memory-only.
  enabled: false,
  endpoint: null,
  // Auth token lives in sessionStorage, not in source or the built bundle.
  tokenKey: 'ember-wick-customer-token',
};

const EVENTS_LIMIT = 200;

class EmberWickSdk {
  constructor(cfg) {
    this.cfg = cfg;
    // In-memory only: never persisted to localStorage/sessionStorage.
    this.events = [];
  }

  _authHeaders() {
    let token;
    try {
      token = globalThis.sessionStorage?.getItem(this.cfg.tokenKey);
    } catch {
      token = undefined;
    }
    return token ? { 'X-Auth-Token': token } : {};
  }

  _headers() {
    return { 'Content-Type': 'application/json', ...this._authHeaders() };
  }

  // ---- Order intake -------------------------------------------------------
  // `payload` shape from the storefront:
  //   { items: [{ key, name, qty, price, variant }], subtotal, currency,
  //     customer: { email, name, address }, totals: { subtotal, shipping, tax, total } }
  async submitOrder(payload = {}) {
    return this._post('/orders', { type: 'order', ...payload });
  }

  // Alias kept for parity with other suites (contact / inquiry forms).
  async submitInquiry(payload = {}) {
    return this._post('/inquiries', { type: 'inquiry', ...payload });
  }

  async _post(path, body) {
    if (!this.cfg.enabled || !this.cfg.endpoint) {
      return { ok: false, unconfigured: true, channel: 'local', path,
        message:
          'Backend not configured. This order/event was NOT sent or stored; ' +
          'set integrations/sdk.js sdkConfig.enabled + endpoint to connect one.' };
    }
    try {
      const res = await fetch(join(this.cfg.endpoint, path), {
        method: 'POST',
        headers: this._headers(),
        body: JSON.stringify(body),
      });
      const data = await safeJson(res);
      return { ok: res.ok, status: res.status, channel: 'backend', path, data };
    } catch (error) {
      return { ok: false, error: String(error), channel: 'backend', path };
    }
  }

  // ---- Analytics ----------------------------------------------------------
  // Events are buffered in memory only; a real backend can drain this.events.
  trackEvent(name, properties = {}) {
    this.events.push({ name, properties, at: Date.now() });
    if (this.events.length > EVENTS_LIMIT) this.events.shift();
    return { ok: true, local: true, name };
  }

  trackPageView(route) {
    return this.trackEvent('page_view', { route });
  }

  getEventCount() {
    return this.events.length;
  }
}

function join(base, path) {
  return String(base).replace(/\/+$/, '') + path;
}

async function safeJson(res) {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

// Module singleton: every page shares one buffer.
let instance;
export function getSdk() {
  if (!instance) instance = new EmberWickSdk(sdkConfig);
  return instance;
}

export default EmberWickSdk;
