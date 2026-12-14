export interface SiteContent {
  brand: {
    name: string;
    english: string;
    descriptor: string;
    copyright: string;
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
    secondary: string;
    image: string;
    imageAlt: string;
    caption: string;
    note: string;
    badges: Array<string>;
  };
  marquee: Array<string>;
  manifesto: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    note: string;
  };
  heritage: {
    eyebrow: string;
    title: string;
    description: string;
    year: string;
    image: string;
    imageAlt: string;
    timeline: Array<{
      year: string;
      title: string;
      text: string;
    }>;
  };
  gallery: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      index: string;
      caption: string;
      image: string;
      imageAlt: string;
    }>;
  };
  stats: {
    eyebrow: string;
    title: string;
    items: Array<{
      value: string;
      prefix: string;
      suffix: string;
      label: string;
    }>;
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
    }>;
  };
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
    form: {
      label: string;
      emailPlaceholder: string;
      submit: string;
      /* Shown while no backend SDK is wired: the study must not fake a send.
         未接入后端 SDK 时显示：研究不得伪造已发送。 */
      offline: string;
      sending: string;
      success: string;
      error: string;
      consent: string;
    };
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
    scroll: string;
    claim: string;
  };
  meta: {
    title: string;
    description: string;
  };
}
export type Collection = SiteContent["collections"]["items"][number];
export interface BusinessConfig {
  email: string | null;
  sdk?: {
    enabled?: boolean;
    globalKey?: string;
    apiBase?: string | null;
    notes?: string;
  };
}
