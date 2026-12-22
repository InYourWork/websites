export interface SiteContent {
  brand: {
    name: string;
    subtitle: string;
    mark: string;
    descriptor: string;
    copyright: string;
  };
  nav: Array<{
    label: string;
    href: string;
    /** Optional page id from pages/registry.json. / 可选的页面 id，取自 pages/registry.json。 */
    page?: string;
  }>;
  hero: {
    eyebrow: string;
    /** Wordmark shown over the canopy. / 花廊上方显示的品牌字标。 */
    logo: string;
    /** Latin display headline, set in the condensed face. / 首屏主标题（拉丁展示字体）。 */
    display: string;
    /** Two short lines under the headline. / 主标题下的两行短句。 */
    cap: Array<string>;
    /** Accessible label for the circular arrow action. / 圆形箭头按钮的无障碍标签。 */
    visitLabel: string;
    title: Array<string>;
    description: string;
    primary: string;
    secondary: string;
    image: string;
    imageAlt: string;
    caption: string;
    scrollHint: string;
    soundLabel: string;
    /** Text shown by the breathing loader while the canopy warms up. / 花廊加载时呼吸图标旁的提示文案。 */
    loading: string;
    /** Accessible label for the volume slider. / 音量滑块的无障碍标签。 */
    volumeLabel: string;
    /** Label for BGM background music. / 背景音乐标签文字。 */
    bgmLabel: string;
    /** Short label for the non-tonal wind bed in the mobile menu. / 移动端菜单里环境风声的短标签。 */
    envSound: string;
    /** Shown while no finished track is deployed yet. / 尚未接入成品音乐时的提示文字。 */
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
      tags: Array<string>;
    }>;
  };
  work: {
    eyebrow: string;
    title: string;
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
      deliverables: Array<string>;
      vintage: string;
      region: string;
      notes: Array<string>;
    }>;
    pageTitle: string;
  };
  process: {
    eyebrow: string;
    title: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    principles: Array<string>;
  };
  story: {
    pageTitle: string;
    eyebrow: string;
    lead: string;
    hero: { image: string; imageAlt: string };
    acts: Array<{
      image: string;
      imageAlt: string;
      title: string;
      body: string;
    }>;
    timeline: Array<{
      year: string;
      title: string;
      description: string;
      image: string;
      imageAlt: string;
    }>;
    quote: string;
    signature: string;
    quoteBg: { image: string; imageAlt: string };
  };
  vineyard: {
    pageTitle: string;
    eyebrow: string;
    title: string;
    intro: string;
    hero: { image: string; imageAlt: string };
    facts: Array<{
      label: string;
      value: string;
    }>;
    terraces: Array<{
      title: string;
      description: string;
    }>;
  };
  visit: {
    pageTitle: string;
    eyebrow: string;
    title: string;
    intro: string;
    note: string;
    hero: { image: string; imageAlt: string };
    experiences: Array<{
      id: string;
      title: string;
      duration: string;
      description: string;
      image: string;
      imageAlt: string;
      includes: Array<string>;
    }>;
  };
  booking: {
    pageTitle: string;
    eyebrow: string;
    title: string;
    description: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    hours: Array<{
      label: string;
      value: string;
    }>;
    note: string;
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
    viewProject: string;
    projectLabel: string;
    closeProject: string;
    deliverables: string;
    skip: string;
    backTop: string;
    navigation: string;
    categories: string;
    language: string;
    home: string;
    allProjects: string;
    backProjects: string;
    notFound: string;
    projectIntro: string;
    languageCurrent: string;
    experienceDuration: string;
    experienceIncludes: string;
    projectYear: string;
    projectLocation: string;
    projectCategory: string;
    projectNotes: string;
    vineyardFacts: string;
    storyTimeline: string;
    demoLabel: string;
    creditsTitle: string;
    creditsNote: string;
  };
  meta: {
    title: string;
    description: string;
  };
}

export type Project = SiteContent["work"]["items"][number];
export interface BusinessConfig {
  email: string | null;
  phone: string | null;
  address: string | null;
}
