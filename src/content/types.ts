export interface ProductCopy {
  name: string; type: string; series: string; desc: string;
  format: string; burn: string; wax: string; notes: string;
}
export interface LocaleContent {
  strings: Record<string, string>;
  products: Record<string, ProductCopy>;
}
