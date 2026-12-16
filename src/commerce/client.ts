import type { CommerceProvider } from "./provider";
import type { CommerceSettings } from "./config";
import { LocalCommerceProvider } from "./providers/local";
import { CommerceError } from "./types";

/**
 * Build the commerce provider chosen by config.
 * 依据配置构建电商后端适配器。
 *
 * This is the single seam where the backend is selected. Adding a new
 * e-commerce SDK later means implementing `CommerceProvider` and returning it
 * here — nothing in the UI changes.
 */
export function createCommerceProvider(
  settings: CommerceSettings,
): CommerceProvider {
  switch (settings.provider) {
    case "shopify":
      throw new CommerceError(
        "provider_unavailable",
        "Shopify integration is not available in this template.",
      );
    case "local":
    default:
      return new LocalCommerceProvider();
  }
}
