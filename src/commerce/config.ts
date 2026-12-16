import type { ShopifyConfig } from "./providers/shopify";

export type CommerceProviderName = "local" | "shopify";

export interface CommerceSettings {
  provider: CommerceProviderName;
  shopify: ShopifyConfig;
}

// Supported build variables. / 支持的构建变量。
interface EnvLike {
  VITE_COMMERCE_PROVIDER?: string;
  VITE_SHOPIFY_STORE_DOMAIN?: string;
  VITE_SHOPIFY_STOREFRONT_TOKEN?: string;
  VITE_SHOPIFY_API_VERSION?: string;
}

/**
 * Resolve commerce settings from environment, defaulting to the local demo.
 * 从环境变量解析电商配置，默认使用本地演示后端。
 *
 * Shopify is reserved; the client rejects it until integration is complete.
 * Shopify 为预留适配器，完成接入前由客户端明确拒绝。
 */
export function resolveSettings(env: EnvLike): CommerceSettings {
  const raw = (env.VITE_COMMERCE_PROVIDER ?? "local").trim().toLowerCase();
  if (!["local", "shopify"].includes(raw))
    throw new Error("Unsupported commerce provider");
  const provider: CommerceProviderName =
    raw === "shopify" ? "shopify" : "local";
  return {
    provider,
    shopify: {
      storeDomain: env.VITE_SHOPIFY_STORE_DOMAIN || undefined,
      storefrontAccessToken: env.VITE_SHOPIFY_STOREFRONT_TOKEN || undefined,
      apiVersion: env.VITE_SHOPIFY_API_VERSION || undefined,
    },
  };
}
