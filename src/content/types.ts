export interface SiteContent {
  brand: {
    name: string;
    english: string;
    descriptor: string;
    copyright: string;
  };
  // Announcement bar above the header / 顶部公告条
  announcement: string;
  // Look inspiration band on the home page / 首页妆容灵感分区
  tryOn: {
    eyebrow: string;
    title: string;
    description: string;
    link: string;
    image: string;
    imageAlt: string;
  };
  // Social lookbook grid (SHOP OUR IG style, masonry) / 社媒妆容网格（SHOP OUR IG 风格，瓦片流）
  social: {
    eyebrow: string;
    title: string;
    handle: string;
    // Shoppable lightbox copy / 可购物弹窗文案
    shopLabel: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
    sourceLabel: string;
    items: Array<{
      image: string;
      alt: string;
      size?: "tall" | "wide" | "square";
      // Caption and source / 配文与来源
      caption: string;
      source: string;
      // Related product IDs / 关联产品 ID
      productIds: Array<string>;
      // Product hotspots: percentage coordinates and product ID / 产品标注：百分比坐标与产品 ID
      hotspots: Array<{ x: number; y: number; product: string }>;
    }>;
  };
  // Holiday fan-faves: horizontal shoppable video-card carousel / 热门单品：横向可滑动视频卡轮播
  fanFaves: {
    eyebrow: string;
    title: string;
    description: string;
    shopLabel: string;
    // Video lightbox copy / 视频弹窗文案
    watchLabel: string;
    playLabel: string;
    pauseLabel: string;
    muteLabel: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
    sourceLabel: string;
    items: Array<{
      image: string;
      alt: string;
      label: string;
      // Optional public HTTPS video and its source; null keeps the poster only.
      // 可选公开 HTTPS 视频与来源；null 时仅展示图片。
      video: string | null;
      source: string;
      lookId: string;
    }>;
  };
  // Email signup band (prototype only, nothing is sent) / 邮件订阅分区（仅原型，不会发送）
  newsletter: {
    title: string;
    description: string;
    placeholder: string;
    button: string;
    note: string;
  };
  nav: Array<{
    label: string;
    href: string;
  }>;
  hero: {
    eyebrow: string;
    title: Array<string>;
    description: string;
    primary: string;
    image: string;
    imageAlt: string;
    caption: string;
    note: string;
  };
  manifesto: {
    eyebrow: string;
    title: string;
    description: string;
  };
  collections: {
    eyebrow: string;
    title: string;
    pageTitle: string;
    intro: string;
    allLabel: string;
    items: Array<{
      id: string;
      name: string;
      category: string;
      summary: string;
      image: string;
      imageAlt: string;
      detail: string;
      highlights: Array<string>;
      // Look detail: steps and related products referenced by stable IDs.
      // 妆容详情：步骤与通过稳定 ID 关联的产品。
      steps?: Array<string>;
      productIds?: Array<string>;
      shopLabel?: string;
    }>;
  };
  products: Array<{
    id: string;
    name: string;
    category: string;
    price: string;
    shade: string;
    image: string;
    imageAlt: string;
    // Product detail fields shared by all locales / 各语言一致的商品详情字段
    description: string;
    highlights: Array<string>;
    sizes: Array<string>;
    howToUse: string;
    ingredients: string;
  }>;
  story: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    link: string;
    paragraphs: Array<string>;
    values: Array<{
      title: string;
      description: string;
    }>;
  };
  faq: {
    title: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    emailLabel: string;
    placeholder: string;
    note: string;
  };
  ui: {
    menu: string;
    closeMenu: string;
    viewCollection: string;
    collectionLabel: string;
    highlights: string;
    skip: string;
    backTop: string;
    navigation: string;
    categories: string;
    language: string;
    home: string;
    allCollections: string;
    backCollections: string;
    notFound: string;
    collectionIntro: string;
    steps: string;
    relatedProducts: string;
    shopNow: string;
    emailLabel: string;
    // Shop and product pages / 商品集合与详情页
    shop: string;
    shopTitle: string;
    shopIntro: string;
    allCategories: string;
    filtersLabel: string;
    productCount: string;
    viewProduct: string;
    addToBag: string;
    bagAdded: string;
    sizeLabel: string;
    categoryLabel: string;
    descriptionLabel: string;
    howToUseLabel: string;
    ingredientsLabel: string;
    usedInLooks: string;
    backToShop: string;
    prototypeNote: string;
    selectSize: string;
    // Shopping bag and checkout prototype / 购物袋与结算原型
    bag: string;
    cartTitle: string;
    cartEmpty: string;
    cartEmptyCta: string;
    cartSubtotal: string;
    cartCheckout: string;
    cartRemove: string;
    cartQtyIncrease: string;
    cartQtyDecrease: string;
    checkoutTitle: string;
    checkoutIntro: string;
    checkoutShipping: string;
    checkoutShippingFree: string;
    checkoutTotal: string;
    checkoutPlaceOrder: string;
    checkoutEmpty: string;
    checkoutPlaced: string;
    // Not-found page and footer / 未找到页面与页脚
    notFoundTitle: string;
    notFoundIntro: string;
    notFoundHome: string;
    notFoundShop: string;
    footerShop: string;
    footerDiscover: string;
    footerSupport: string;
  };
  meta: {
    title: string;
    description: string;
  };
}
export type Collection = SiteContent["collections"]["items"][number];
export interface BusinessConfig {
  email: string | null;
}
