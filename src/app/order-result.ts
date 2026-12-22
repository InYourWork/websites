import type { SdkResult } from '../integrations/sdk';

/** Only confirmed backend responses can finish checkout. / 仅确认成功的后端响应可完成结算。 */
export function confirmedOrderId(result: SdkResult): string | null {
  if (!result.ok || result.unconfigured || result.channel !== 'backend') return null;
  const data = result.data;
  if (!data || typeof data !== 'object') return null;
  if ('ok' in data && data.ok === false) return null;
  if (!('orderId' in data) || typeof data.orderId !== 'string') return null;
  return data.orderId.trim() || null;
}
