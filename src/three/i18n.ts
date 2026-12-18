// Full-site i18n for Ember & Wick: English / Simplified Chinese / Korean.
// One dictionary keyed by dotted string ids. Static DOM nodes carry
// data-i18n / data-i18n-ph (placeholder) / data-i18n-al (aria-label) and are
// refreshed by applyI18n(); dynamic strings built in JS call t() directly.
// A single subscriber callback lets the 3D engine re-render live text
// (bar, cart rows, open detail, titles) whenever the language changes.
// Full-site trilingual: static DOM is annotated with data-i18n and refreshed
// by applyI18n; dynamic JS strings call t(); on language change a subscriber
// callback lets the 3D engine repaint live text.

export type Lang = 'en' | 'zh' | 'ko';

export const LANGS: { id: Lang; short: string; label: string }[] = [
  { id: 'en', short: 'EN', label: 'English' },
  { id: 'zh', short: '中文', label: '简体中文' },
  { id: 'ko', short: '한국어', label: '한국어' }
];

type Dict = Record<string, string>;

export const STRINGS: Record<Lang, Dict> = {
  en: {
    'meta.home': 'Ember & Wick — Home scents',
    'meta.browse': 'Ember & Wick — Browse the set',
    'meta.list': 'Ember & Wick — The collection',
    'meta.product': 'Ember & Wick — Product',
    'meta.cart': 'Ember & Wick — Your basket',
    'meta.checkout': 'Ember & Wick — Checkout',

    'nav.shop': 'Shop',
    'nav.read': 'Read',
    'nav.stores': 'Stores',
    'nav.search': 'Search',
    'nav.login': 'Login',
    'nav.basket': 'Basket',

    'hero.eyebrow': 'Scents for home',
    'hero.headline': 'Your quiet evening edit',
    'hero.body1': 'We pair a slow-burning candle with a reed diffuser and votives',
    'hero.body2': 'in warm fig, cedar and vanilla notes for a slow, calm evening.',
    'hero.shopset': 'Shop the Set',

    'bar.viewset': 'View the set',
    'bar.browseall': 'Browse the collection',
    'bar.add': 'Add to basket',
    'bar.added': 'Added',
    'bar.setlabel': 'The quiet evening collection',
    'bar.setsave': 'Save €14.00',

    'browse.back': '↑ Back to top',

    'chip.add': 'Add to basket',

    'cart.title': 'Your basket',
    'cart.empty': 'Your basket is empty.',
    'cart.total': 'Total',
    'cart.checkout': 'Checkout',
    'cart.viewfull': 'View full cart →',
    'cart.remove': 'Remove',
    'cart.back': '← Continue shopping',
    'cart.dec': 'Decrease',
    'cart.inc': 'Increase',
    'cart.itemsOne': 'item',
    'cart.itemsMany': 'items',

    'list.eyebrow': 'Shop all',
    'list.title': 'The collection',
    'list.close': 'Back to home',
    'list.view': 'View product →',

    'detail.back': '← Back to list',
    'detail.add': 'Add to basket',
    'detail.added': 'Added to basket',
    'detail.view3d': '3D',
    'detail.viewphoto': 'Photo',
    'detail.format': 'Format',
    'detail.burn': 'Burn / life',
    'detail.wax': 'Wax',
    'detail.notes': 'Notes',

    'co.brand': 'Ember & Wick',
    'co.step1': 'Basket',
    'co.step2': 'Delivery',
    'co.step3': 'Payment',
    'co.delivery_h': 'Delivery details',
    'co.delivery_sub': 'Where should we send your order? All prices include VAT.',
    'co.email': 'Email',
    'co.first': 'First name',
    'co.last': 'Last name',
    'co.address': 'Address',
    'co.addr_ph': 'Street and number',
    'co.city': 'City',
    'co.postal': 'Postal code',
    'co.shipping': 'Shipping method',
    'co.back_basket': 'Back to basket',
    'co.to_payment': 'Continue to payment',
    'co.payment_h': 'Payment',
    'co.payment_sub': 'This is a demo checkout — no real card is charged.',
    'co.method': 'Payment method',
    'co.cardnum': 'Card number',
    'co.exp': 'Expiry',
    'co.cvc': 'CVC',
    'co.back': 'Back',
    'co.place': 'Place order',
    'co.thanks': 'Thank you — your order is placed',
    'co.order': 'Order',
    'co.sent': 'A confirmation has been sent to your email.',
    'co.continue': 'Continue shopping',
    'co.summary': 'Order summary',
    'co.subtotal': 'Subtotal',
    'co.shipping_line': 'Shipping',
    'co.free': 'Free',
    'co.total': 'Total',
    'co.qty': 'Qty',
    'co.trust': 'Free EU shipping over €60 · 30-day returns · Carbon-neutral delivery',
    'co.err_email': 'Enter a valid email address.',
    'co.err_required': 'This field is required.',
    'co.err_card': 'Enter a valid card number.',
    'co.err_exp': 'Use MM/YY format.',
    'co.err_cvc': 'Enter the 3-digit code.',
    'co.card_ph': '4242 4242 4242 4242',
    'co.exp_ph': 'MM/YY',
    'co.cvc_ph': '123',
    'co.email_ph': 'you@example.com',

    'ann.added': 'added to basket',
    'ship.std': 'Standard',
    'ship.std_d': '3–5 working days',
    'ship.express': 'Express',
    'ship.express_d': '1–2 working days',
    'ship.collect': 'Click & Collect',
    'ship.collect_d': 'Ready in 2h, pick up in store',
    'pay.card': 'Card',
    'pay.card_d': 'Visa, Mastercard, Amex',
    'pay.paypal': 'PayPal',
    'pay.paypal_d': 'Redirects to PayPal (demo)',
    'pay.klarna': 'Klarna',
    'pay.klarna_d': 'Pay in 3 — 0% interest'
  },

  zh: {
    'meta.home': 'Ember & Wick — 家居香氛',
    'meta.browse': 'Ember & Wick — 浏览套装',
    'meta.list': 'Ember & Wick — 全部系列',
    'meta.product': 'Ember & Wick — 商品详情',
    'meta.cart': 'Ember & Wick — 你的购物袋',
    'meta.checkout': 'Ember & Wick — 结算',

    'nav.shop': '选购',
    'nav.read': '品牌故事',
    'nav.stores': '门店',
    'nav.search': '搜索',
    'nav.login': '登录',
    'nav.basket': '购物袋',

    'hero.eyebrow': '家居香氛',
    'hero.headline': '属于你的静谧夜晚',
    'hero.body1': '我们以慢燃蜡烛，搭配藤条扩香与小烛，',
    'hero.body2': '无花果、雪松与香草的温暖气息，陪你度过舒缓的夜晚。',
    'hero.shopset': '选购套装',

    'bar.viewset': '查看套装',
    'bar.browseall': '浏览全部',
    'bar.add': '加入购物袋',
    'bar.added': '已加入',
    'bar.setlabel': '静谧夜晚系列',
    'bar.setsave': '立省 €14.00',

    'browse.back': '↑ 返回顶部',

    'chip.add': '加入购物袋',

    'cart.title': '你的购物袋',
    'cart.empty': '购物袋是空的。',
    'cart.total': '合计',
    'cart.checkout': '去结算',
    'cart.viewfull': '查看完整购物车 →',
    'cart.remove': '移除',
    'cart.back': '← 继续购物',
    'cart.dec': '减少',
    'cart.inc': '增加',
    'cart.itemsOne': '件',
    'cart.itemsMany': '件',

    'list.eyebrow': '全部商品',
    'list.title': '系列产品',
    'list.close': '返回首页',
    'list.view': '查看详情 →',

    'detail.back': '← 返回列表',
    'detail.add': '加入购物袋',
    'detail.added': '已加入购物袋',
    'detail.view3d': '3D',
    'detail.viewphoto': '实拍',
    'detail.format': '规格',
    'detail.burn': '燃烧时长',
    'detail.wax': '蜡材',
    'detail.notes': '香调',

    'co.brand': 'Ember & Wick',
    'co.step1': '购物袋',
    'co.step2': '配送',
    'co.step3': '支付',
    'co.delivery_h': '配送信息',
    'co.delivery_sub': '我们应把订单寄到哪里？所有价格均已含税。',
    'co.email': '电子邮箱',
    'co.first': '名',
    'co.last': '姓',
    'co.address': '地址',
    'co.addr_ph': '街道及门牌号',
    'co.city': '城市',
    'co.postal': '邮政编码',
    'co.shipping': '配送方式',
    'co.back_basket': '返回购物袋',
    'co.to_payment': '继续去支付',
    'co.payment_h': '支付',
    'co.payment_sub': '这是一次演示结算——不会真正扣款。',
    'co.method': '支付方式',
    'co.cardnum': '卡号',
    'co.exp': '有效期',
    'co.cvc': '安全码',
    'co.back': '返回',
    'co.place': '提交订单',
    'co.thanks': '感谢惠顾——你的订单已提交',
    'co.order': '订单号',
    'co.sent': '确认邮件已发送至你的邮箱。',
    'co.continue': '继续购物',
    'co.summary': '订单摘要',
    'co.subtotal': '小计',
    'co.shipping_line': '运费',
    'co.free': '免费',
    'co.total': '合计',
    'co.qty': '数量',
    'co.trust': '满 €60 欧盟境内免运费 · 30 天可退 · 碳中和配送',
    'co.err_email': '请输入有效的邮箱地址。',
    'co.err_required': '此项为必填。',
    'co.err_card': '请输入有效的卡号。',
    'co.err_exp': '请使用 MM/YY 格式。',
    'co.err_cvc': '请输入 3 位安全码。',
    'co.card_ph': '4242 4242 4242 4242',
    'co.exp_ph': 'MM/YY',
    'co.cvc_ph': '123',
    'co.email_ph': 'you@example.com',

    'ann.added': '已加入购物袋',
    'ship.std': '标准配送',
    'ship.std_d': '3–5 个工作日',
    'ship.express': '加急配送',
    'ship.express_d': '1–2 个工作日',
    'ship.collect': '到店自取',
    'ship.collect_d': '2 小时备好，门店自取',
    'pay.card': '银行卡',
    'pay.card_d': 'Visa、Mastercard、美国运通',
    'pay.paypal': 'PayPal',
    'pay.paypal_d': '跳转至 PayPal（演示）',
    'pay.klarna': 'Klarna',
    'pay.klarna_d': '分 3 期——0 利息'
  },

  ko: {
    'meta.home': 'Ember & Wick — 홈 프래그런스',
    'meta.browse': 'Ember & Wick — 세트 둘러보기',
    'meta.list': 'Ember & Wick — 컬렉션',
    'meta.product': 'Ember & Wick — 상품 상세',
    'meta.cart': 'Ember & Wick — 장바구니',
    'meta.checkout': 'Ember & Wick — 결제',

    'nav.shop': '쇼핑',
    'nav.read': '브랜드',
    'nav.stores': '매장',
    'nav.search': '검색',
    'nav.login': '로그인',
    'nav.basket': '장바구니',

    'hero.eyebrow': '홈 프래그런스',
    'hero.headline': '고요한 저녁을 위한 편집',
    'hero.body1': '느리게 타는 캔들과 리드 디퓨저, 보티브를',
    'hero.body2': '무화과, 시더, 바닐라의 온기로 잔잔한 저녁을 함께합니다.',
    'hero.shopset': '세트 구매',

    'bar.viewset': '세트 보기',
    'bar.browseall': '전체 보기',
    'bar.add': '장바구니 담기',
    'bar.added': '담김',
    'bar.setlabel': '조용한 저녁 컬렉션',
    'bar.setsave': '€14.00 할인',

    'browse.back': '↑ 맨 위로',

    'chip.add': '장바구니 담기',

    'cart.title': '장바구니',
    'cart.empty': '장바구니가 비어 있습니다.',
    'cart.total': '합계',
    'cart.checkout': '결제하기',
    'cart.viewfull': '장바구니 전체 보기 →',
    'cart.remove': '삭제',
    'cart.back': '← 쇼핑 계속하기',
    'cart.dec': '수량 감소',
    'cart.inc': '수량 증가',
    'cart.itemsOne': '개',
    'cart.itemsMany': '개',

    'list.eyebrow': '전체 상품',
    'list.title': '컬렉션',
    'list.close': '홈으로',
    'list.view': '상세 보기 →',

    'detail.back': '← 목록으로',
    'detail.add': '장바구니 담기',
    'detail.added': '장바구니에 담았습니다',
    'detail.view3d': '3D',
    'detail.viewphoto': '사진',
    'detail.format': '타입',
    'detail.burn': '연소 시간',
    'detail.wax': '왁스',
    'detail.notes': '노트',

    'co.brand': 'Ember & Wick',
    'co.step1': '장바구니',
    'co.step2': '배송',
    'co.step3': '결제',
    'co.delivery_h': '배송 정보',
    'co.delivery_sub': '어디로 보내드릴까요? 모든 가격에 VAT가 포함됩니다.',
    'co.email': '이메일',
    'co.first': '이름',
    'co.last': '성',
    'co.address': '주소',
    'co.addr_ph': '도로명 및 번호',
    'co.city': '도시',
    'co.postal': '우편번호',
    'co.shipping': '배송 방법',
    'co.back_basket': '장바구니로',
    'co.to_payment': '결제 계속하기',
    'co.payment_h': '결제',
    'co.payment_sub': '데모 결제입니다 — 실제 청구되지 않습니다.',
    'co.method': '결제 수단',
    'co.cardnum': '카드 번호',
    'co.exp': '만료일',
    'co.cvc': 'CVC',
    'co.back': '뒤로',
    'co.place': '주문하기',
    'co.thanks': '주문이 완료되었습니다 — 감사합니다',
    'co.order': '주문번호',
    'co.sent': '확인 이메일을 보내드렸습니다.',
    'co.continue': '쇼핑 계속하기',
    'co.summary': '주문 요약',
    'co.subtotal': '소계',
    'co.shipping_line': '배송비',
    'co.free': '무료',
    'co.total': '합계',
    'co.qty': '수량',
    'co.trust': '€60 이상 EU 무료배송 · 30일 반품 · 탄소중립 배송',
    'co.err_email': '올바른 이메일 주소를 입력하세요.',
    'co.err_required': '필수 항목입니다.',
    'co.err_card': '올바른 카드 번호를 입력하세요.',
    'co.err_exp': 'MM/YY 형식으로 입력하세요.',
    'co.err_cvc': '3자리 코드를 입력하세요.',
    'co.card_ph': '4242 4242 4242 4242',
    'co.exp_ph': 'MM/YY',
    'co.cvc_ph': '123',
    'co.email_ph': 'you@example.com',

    'ann.added': '장바구니에 담김',
    'ship.std': '표준 배송',
    'ship.std_d': '영업일 3–5일',
    'ship.express': '빠른 배송',
    'ship.express_d': '영업일 1–2일',
    'ship.collect': '매장 픽업',
    'ship.collect_d': '2시간 준비, 매장에서 수령',
    'pay.card': '카드',
    'pay.card_d': 'Visa, Mastercard, Amex',
    'pay.paypal': 'PayPal',
    'pay.paypal_d': 'PayPal로 이동(데모)',
    'pay.klarna': 'Klarna',
    'pay.klarna_d': '3회 분할 — 무이자'
  }
};

// Localised product copy: display name, category label, format/burn/wax/notes,
// description, and the price (kept identical across languages).
// Per-language product copy: name, category, spec/burn/wax/notes, description.
// Prices are identical across languages.
// ===== extra page copy (Read / Stores / Search) =====
// Appended as one merge so the core storefront dictionary blocks above stay
// focused; t() reads the merged STRINGS at runtime.
const EXTRA: Record<Lang, Dict> = {
  en: {
    'meta.read': 'Ember & Wick — The journal',
    'meta.stores': 'Ember & Wick — Stores',
    'meta.search': 'Ember & Wick — Search',
    'read.eyebrow': 'The journal',
    'read.title': 'Slow living, by candlelight',
    'read.lead': 'Stories, rituals and notes from our atelier — a look behind every scent we pour.',
    'read.intro': 'We make fragrance for the in-between hours — the quiet after the door closes, the ten minutes before sleep. Every Ember & Wick scent is poured by hand in small batches, so the light stays soft and the burn stays slow.',
    'read.j1.tag': 'Craft',
    'read.j1.title': 'Why we pour in small batches',
    'read.j1.excerpt': 'Hand-pouring lets us match each wax to its vessel and keep the scent load honest. No shortcuts, no warehouse ageing — just a slower, warmer candle.',
    'read.j2.tag': 'Ritual',
    'read.j2.title': 'The evening wind-down',
    'read.j2.excerpt': 'A fifteen-minute ritual with fig, cedar and a single match. How to turn a hard day into a soft room, one low flame at a time.',
    'read.j3.tag': 'Sourcing',
    'read.j3.title': 'Where our scents come from',
    'read.j3.excerpt': 'Madagascar vanilla, Mediterranean fig, Nordic cedar. A short map of the places behind the aromas in your home.',
    'read.more': 'Read more →',
    'read.cta': 'New to the range?',
    'read.cta_btn': 'Shop the set',
    'stores.eyebrow': 'Visit us',
    'stores.title': 'Find us in person',
    'stores.intro': 'Every store doubles as a small refill bar. Come smell the range, top up a diffuser, or collect an order placed online.',
    'stores.address': 'Address',
    'stores.hours': 'Opening hours',
    'stores.phone': 'Phone',
    'stores.visit': 'View on map →',
    'search.eyebrow': 'Search',
    'search.title': 'Find your scent',
    'search.ph': 'Search candles, diffusers, notes…',
    'search.hint': 'Start typing to browse the collection.',
    'search.results': 'results',
    'search.result': 'result',
    'search.none': 'No matches. Try “fig”, “vanilla” or “diffuser”.',
    'search.view': 'View product →',
    'read.featured': 'Featured Story',
    'read.feat.title': 'The craft of slow fragrance',
    'read.feat.excerpt': 'Hand-poured in small batches, every Ember & Wick scent begins with raw botanicals.',
    'read.feat.meta': 'Nov 2025 · 6 min read',
    'read.c1.tag': 'Journal',
    'read.c1.title': 'Notes on amber & smoke',
    'read.c1.excerpt': 'Why our signature base lingers longer than most.',
    'read.c1.meta': 'Oct 2025 · 4 min read',
    'read.c2.tag': 'Rituals',
    'read.c2.title': 'Building an evening ritual',
    'read.c2.excerpt': 'Three ways to layer scent through your home.',
    'read.c2.meta': 'Sep 2025 · 5 min read',
    'read.c3.tag': 'Ingredients',
    'read.c3.title': 'Sourcing sustainable waxes',
    'read.c3.excerpt': 'A cleaner, slower burn from farm to candle.',
    'read.c3.meta': 'Aug 2025 · 7 min read',
    'read.shop': 'Shop the collection',
    'read.back': 'Back home',
    'stores.tag': 'Our flagship rooms across Europe.',
    'stores.back': 'Back home',
    'search.placeholder': 'Search products, notes, scents...',
    'search.back': 'Back to home',
    'co.name': 'Full name',
    'co.zip': 'ZIP / Postal code',
    'footer.tag': 'Slow fragrance, hand-poured.',
    'footer.shop': 'Shop',
    'footer.about': 'About',
  },
  zh: {
    'meta.read': 'Ember & Wick — 品牌日志',
    'meta.stores': 'Ember & Wick — 门店',
    'meta.search': 'Ember & Wick — 搜索',
    'read.eyebrow': '品牌日志',
    'read.title': '烛光里的慢生活',
    'read.lead': '来自工作室的故事、仪式与香调笔记——看见每一支蜡烛背后的用心。',
    'read.intro': '我们为"一天之间的缝隙"而造香——关门后的宁静、入睡前那十分钟。每一款 Ember & Wick 香氛都手工小批量浇注，让光线更柔和，让燃烧更缓慢。',
    'read.j1.tag': '工艺',
    'read.j1.title': '为什么坚持小批量手工',
    'read.j1.excerpt': '手工浇注让我们为每种蜡匹配最合适的容器，也让香氛浓度恰到好处。没有捷径，没有仓储陈化——只有更慢、更温暖的一支蜡烛。',
    'read.j2.tag': '仪式',
    'read.j2.title': '晚间的放松仪式',
    'read.j2.excerpt': '无花果、雪松，再加一根火柴的十五分钟仪式。如何把疲惫的一天，变成一间柔软的房间,从一缕微光开始。',
    'read.j3.tag': '溯源',
    'read.j3.title': '我们的香气来自哪里',
    'read.j3.excerpt': '马达加斯加香草、地中海无花果、北欧雪松。一张小地图,带你认得家中香气背后的产地。',
    'read.more': '阅读全文 →',
    'read.cta': '初次接触这个系列?',
    'read.cta_btn': '选购套装',
    'stores.eyebrow': '到店探访',
    'stores.title': '来线下遇见我们',
    'stores.intro': '每家门店都兼作小型补充站。来闻遍全系列、为扩香瓶续液,或自提线上下单的商品。',
    'stores.address': '地址',
    'stores.hours': '营业时间',
    'stores.phone': '电话',
    'stores.visit': '在地图查看 →',
    'search.eyebrow': '搜索',
    'search.title': '找到属于你的香气',
    'search.ph': '搜索蜡烛、扩香、香调……',
    'search.hint': '输入关键词,浏览全部系列。',
    'search.results': '个结果',
    'search.result': '个结果',
    'search.none': '没有匹配结果,试试"无花果""香草"或"扩香"。',
    'search.view': '查看详情 →',
    'read.featured': '精选故事',
    'read.feat.title': '慢香氛的手艺',
    'read.feat.excerpt': '每一款 Ember & Wick 香氛都从天然植物原料开始，手工小批量浇注。',
    'read.feat.meta': '2025年11月 · 6 分钟阅读',
    'read.c1.tag': '日志',
    'read.c1.title': '琥珀与烟熏的香调笔记',
    'read.c1.excerpt': '为什么我们的招牌基调比多数香氛留香更久。',
    'read.c1.meta': '2025年10月 · 4 分钟阅读',
    'read.c2.tag': '仪式',
    'read.c2.title': '打造属于你的晚间仪式',
    'read.c2.excerpt': '三种方式，让香气在家中层层铺展。',
    'read.c2.meta': '2025年9月 · 5 分钟阅读',
    'read.c3.tag': '原料',
    'read.c3.title': '甄选可持续蜡材',
    'read.c3.excerpt': '从农场到蜡烛，更洁净、更缓慢的燃烧。',
    'read.c3.meta': '2025年8月 · 7 分钟阅读',
    'read.shop': '选购全系列',
    'read.back': '返回首页',
    'stores.tag': '遍布欧洲的旗舰体验空间。',
    'stores.back': '返回首页',
    'search.placeholder': '搜索产品、香调、香气……',
    'search.back': '返回首页',
    'co.name': '姓名',
    'co.zip': '邮编',
    'footer.tag': '手工浇注的慢香氛。',
    'footer.shop': '选购',
    'footer.about': '关于',
  },
  ko: {
    'meta.read': 'Ember & Wick — 저널',
    'meta.stores': 'Ember & Wick — 매장',
    'meta.search': 'Ember & Wick — 검색',
    'read.eyebrow': '저널',
    'read.title': '캔들빛 속의 느린 일상',
    'read.lead': '아틀리에의 이야기, 의식, 그리고 향 노트 — 정성껏 담는 모든 향의 이야기를 살펴보세요.',
    'read.intro': '우리는 하루 사이의 시간을 위한 향을 만듭니다—문이 닫힌 뒤의 고요, 잠들기 전의 10분. 모든 Ember & Wick 향은 소량으로 수작업 부어 빛은 부드럽게, 연소는 느리게 만듭니다.',
    'read.j1.tag': '장인',
    'read.j1.title': '소량 핸드푸어를 고집하는 이유',
    'read.j1.excerpt': '수작업 부어는 각 왁스에 맞는 용기를 고르고 향의 농도를 정직하게 유지합니다. 지름길도, 창고 숙성도 없이—더 느리고 따뜻한 캔들입니다.',
    'read.j2.tag': '의식',
    'read.j2.title': '저녁의 릴랙스 루틴',
    'read.j2.excerpt': '무화과, 삼나무, 그리고 한 번의 성냥으로 채우는 15분의 의식. 힘든 하루를 부드러운 공간으로 바꾸는 방법, 낮은 불빛부터.',
    'read.j3.tag': '원료',
    'read.j3.title': '우리 향의 출처',
    'read.j3.excerpt': '마다가스카르 바닐라, 지중해 무화과, 북유럽 삼나무. 집 안 향背后의 산지를 짧은 지도로 만나보세요.',
    'read.more': '더 읽기 →',
    'read.cta': '처음 이 컬렉션을 만나시나요?',
    'read.cta_btn': '세트 쇼핑',
    'stores.eyebrow': '매장 방문',
    'stores.title': '오프라인에서 만나다',
    'stores.intro': '모든 매장은 리필 바로도 운영됩니다. 컬렉션을 향으로 만나고, 디퓨저를 채우고, 온라인 주문을 픽업하세요.',
    'stores.address': '주소',
    'stores.hours': '영업 시간',
    'stores.phone': '전화',
    'stores.visit': '지도에서 보기 →',
    'search.eyebrow': '검색',
    'search.title': '당신의 향을 찾으세요',
    'search.ph': '캔들, 디퓨저, 노트 검색…',
    'search.hint': '키워드를 입력해 컬렉션을 둘러보세요.',
    'search.results': '개 결과',
    'search.result': '개 결과',
    'search.none': '일치하는 결과가 없습니다. “무화과”, “바닐라”, “디퓨저”를 시도해 보세요.',
    'search.view': '상세 보기 →',
    'read.featured': '추천 이야기',
    'read.feat.title': '느린 향을 만드는 기술',
    'read.feat.excerpt': '모든 Ember & Wick 향은 천연 식물 원료로 시작해 소량으로 손수 붓습니다.',
    'read.feat.meta': '2025년 11월 · 6분 읽기',
    'read.c1.tag': '저널',
    'read.c1.title': '앰버와 스모크 향 노트',
    'read.c1.excerpt': '우리의 시그니처 베이스가 더 오래 남는 이유.',
    'read.c1.meta': '2025년 10월 · 4분 읽기',
    'read.c2.tag': '의식',
    'read.c2.title': '저녁 의식 만들기',
    'read.c2.excerpt': '집 안 가득 향을 겹겹이 더하는 세 가지 방법.',
    'read.c2.meta': '2025년 9월 · 5분 읽기',
    'read.c3.tag': '원료',
    'read.c3.title': '지속 가능한 왁스 선정',
    'read.c3.excerpt': '농장에서 캔들까지, 더 깨끗하고 느린 연소.',
    'read.c3.meta': '2025년 8월 · 7분 읽기',
    'read.shop': '컬렉션 쇼핑하기',
    'read.back': '홈으로',
    'stores.tag': '유럽 각지의 플래그십 공간.',
    'stores.back': '홈으로',
    'search.placeholder': '제품, 향, 노트를 검색하세요…',
    'search.back': '홈으로',
    'co.name': '이름',
    'co.zip': '우편번호',
    'footer.tag': '손으로 붓는 느린 향기.',
    'footer.shop': '쇼핑',
    'footer.about': '소개',
  }
};
(['en', 'zh', 'ko'] as Lang[]).forEach((L) => { Object.assign(STRINGS[L], EXTRA[L]); });

export interface ProductL10n {
  name: string; type: string; series: string; desc: string;
  format: string; burn: string; wax: string; notes: string;
}

export const PRODUCTS_L: Record<Lang, Record<string, ProductL10n>> = {
  en: {
    vanilla: { name: 'Vanilla Bean Candle', type: 'Scented candle', series: 'VANILLA BEAN', desc: 'Warm Madagascar bourbon vanilla folded into toasted amber and a whisper of tonka. Our best-selling comfort scent, hand-poured into reusable amber glass.', format: 'Glass candle', burn: '35-45 hours', wax: 'Natural coconut wax', notes: 'Vanilla, amber, tonka' },
    fig: { name: 'Fig & Cedar Candle', type: 'Scented candle', series: 'FIG & CEDAR', desc: 'Sun-ripened black fig with green leaf, cedar and a soft musk base. A fresh yet grounding aroma for living spaces.', format: 'Glass candle', burn: '35-45 hours', wax: 'Natural coconut wax', notes: 'Fig, cedar, musk' },
    reed: { name: 'Fig & Cedar Diffuser', type: 'Reed diffuser', series: 'FIG & CEDAR', desc: 'Diffuser oil of sandalwood, vanilla orchid and sheer musk. Twelve natural rattan reeds deliver a steady, flameless fragrance for up to twelve weeks.', format: 'Reed diffuser', burn: 'Up to 12 weeks', wax: 'Diffuser oil', notes: 'Fig, sandalwood, musk' },
    pillar: { name: 'Lemon Zest Pillar', type: 'Pillar candle', series: 'LEMON ZEST', desc: 'A pure beeswax pillar with honeyed benzoin and golden amber. Sculptural, smoke-free and self-supporting on any mantel or table.', format: 'Pillar candle', burn: '35-45 hours', wax: 'Pure beeswax', notes: 'Lemon, benzoin, amber' },
    votive: { name: 'Fig & Cedar Votive', type: 'Votive', series: 'FIG & CEDAR', desc: 'Amber and smoky vetiver in a single-wick silver votive. A low, moody glow for shelves and evening tablescapes.', format: 'Votive candle', burn: '35-45 hours', wax: 'Natural coconut wax', notes: 'Amber, vetiver, musk' },
    tea: { name: 'Black Tea Candle', type: 'Tea lights', series: 'BLACK TEA', desc: 'Clean-burning coconut-blend tea lights, unscented and sulphur-free, the quiet workhorse of any candlelit setting.', format: 'Tea lights (x12)', burn: '4 hours each', wax: 'Coconut blend', notes: 'Black tea, smoke, wood' }
  },
  zh: {
    vanilla: { name: '香草豆蜡烛', type: '香氛蜡烛', series: '香草豆', desc: '来自马达加斯加的波旁香草，融进烘烤琥珀与一丝零陵香豆。我们最畅销的治愈香调，手工注入可重复使用的琥珀玻璃杯。', format: '玻璃蜡烛', burn: '35–45 小时', wax: '天然椰子蜡', notes: '香草、琥珀、零陵香豆' },
    fig: { name: '无花果雪松蜡烛', type: '香氛蜡烛', series: '无花果雪松', desc: '阳光熟成的黑无花果，配以青叶、雪松与柔和麝香基底。清新而沉稳，适合起居空间。', format: '玻璃蜡烛', burn: '35–45 小时', wax: '天然椰子蜡', notes: '无花果、雪松、麝香' },
    reed: { name: '无花果雪松扩香', type: '藤条扩香', series: '无花果雪松', desc: '檀香、香草兰与清透麝香的扩香精油。十二根天然藤条带来长达十二周稳定、无明火的香氛。', format: '藤条扩香', burn: '长达 12 周', wax: '扩香精油', notes: '无花果、檀香、麝香' },
    pillar: { name: '柠檬皮柱状蜡烛', type: '柱状蜡烛', series: '柠檬皮', desc: '纯蜂蜡柱状蜡烛，缀以蜂蜜安息香与金黄琥珀。造型雕塑感、无黑烟，可自立于壁炉或桌面。', format: '柱状蜡烛', burn: '35–45 小时', wax: '纯蜂蜡', notes: '柠檬、安息香、琥珀' },
    votive: { name: '无花果雪松小烛', type: '小烛', series: '无花果雪松', desc: '琥珀与烟熏岩兰草，单芯银色小烛。低柔微光，为层架与夜间餐桌添色。', format: '小蜡烛', burn: '35–45 小时', wax: '天然椰子蜡', notes: '琥珀、岩兰草、麝香' },
    tea: { name: '红茶蜡烛', type: '茶蜡', series: '红茶', desc: '洁净燃烧的椰子混蜡茶蜡，无香无硫，是任何烛光场景中最安静的多面手。', format: '茶蜡（12 只）', burn: '每只约 4 小时', wax: '椰子混蜡', notes: '红茶、烟感、木质' }
  },
  ko: {
    vanilla: { name: '바닐라빈 캔들', type: '향초', series: '바닐라빈', desc: '마다가스카르 버번 바닐라를 로스팅 앰버와 약간의 통카빈에 녹였습니다. 가장 사랑받는 컨퍼턴스 향으로, 재사용 가능한 앰버 유리에 손으로 부었습니다.', format: '유리 캔들', burn: '35–45시간', wax: '천연 코코넛 왁스', notes: '바닐라, 앰버, 통카' },
    fig: { name: '피그 & 시더 캔들', type: '향초', series: '피그 & 시더', desc: '햇빛에 익은 블랙 피그에 그린 리프, 시더, 부드러운 머스크 베이스. 상쾌하면서도 차분한 거실용 향.', format: '유리 캔들', burn: '35–45시간', wax: '천연 코코넛 왁스', notes: '무화과, 시더, 머스크' },
    reed: { name: '피그 & 시더 디퓨저', type: '리드 디퓨저', series: '피그 & 시더', desc: '샌달우드, 바닐라 오키드, 은은한 머스크의 디퓨저 오일. 12개의 천연 라탄 리드가 최대 12주 동안 불 없이 일정하게 향을 전합니다.', format: '리드 디퓨저', burn: '최대 12주', wax: '디퓨저 오일', notes: '무화과, 샌달우드, 머스크' },
    pillar: { name: '레몬제스트 필러', type: '필러 캔들', series: '레몬제스트', desc: '꿀빛 벤조인과 골든 앰버를 더한 순수 비즈왁스 필러. 조각 같은 실루엣, 그을음 없이 벽난로·테이블에 혼자 설 수 있습니다.', format: '필러 캔들', burn: '35–45시간', wax: '순수 비즈왁스', notes: '레몬, 벤조인, 앰버' },
    votive: { name: '피그 & 시더 보티브', type: '보티브', series: '피그 & 시더', desc: '앰버와 스모키 베티버를 싱글 윅 실버 보티브에. 선반과 저녁 테이블을 위한 낮고 분위기 있는 빛.', format: '보티브 캔들', burn: '35–45시간', wax: '천연 코코넛 왁스', notes: '앰버, 베티버, 머스크' },
    tea: { name: '블랙티 캔들', type: '티라이트', series: '블랙티', desc: '깨끗하게 타는 코코넛 블렌드 티라이트. 무향·무황, any 촛불 자리를 조용히 지탱하는 기본.', format: '티라이트 (x12)', burn: '개당 4시간', wax: '코코넛 블렌드', notes: '블랙티, 스모키, 우디' }
  }
};

// ===== runtime =====
let current: Lang = 'en';
// Language-change subscribers. The imperative hero (refreshLiveText) and the
// React store both register here; this is a multi-listener set, not a single slot.
let onChange: Array<() => void> = [];

export function initLang(l?: string | null): void {
  if (l === 'en' || l === 'zh' || l === 'ko') current = l;
}
export function getLang(): Lang { return current; }
export function setLang(l: Lang): void {
  if (l === current) return;
  current = l;
  try { localStorage.setItem('ew-lang', l); } catch {}
  applyI18n();
  onChange.forEach((cb) => cb());
}
export function onLangChange(cb: () => void): void { onChange.push(cb); }

export function t(key: string): string {
  return (STRINGS[current] && STRINGS[current][key]) ?? STRINGS.en[key] ?? key;
}

export function prod(key: string): ProductL10n {
  return (PRODUCTS_L[current] && PRODUCTS_L[current][key]) || PRODUCTS_L.en[key];
}

function readStoredLang(): string | null {
  try { return localStorage.getItem('ew-lang'); } catch { return null; }
}

// Map our language id to the correct <html lang> BCP-47 code.
const HTML_LANG: Record<Lang, string> = { en: 'en', zh: 'zh-CN', ko: 'ko' };

// Refresh every annotated DOM node (text, placeholder, aria-label).
// Refresh every annotated node (text, placeholder, aria-label).
export function applyI18n(): void {
  // Keep <html lang> accurate and opt out of browser auto-translation so the
  // user's machine translation never fights our own EN/ZH/KO switcher.
  // Sync <html lang> and disable browser auto-translation so machine translation
// never fights the in-site trilingual switcher.
  document.documentElement.lang = HTML_LANG[current] || 'en';
  document.documentElement.setAttribute('translate', 'no');
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (k) el.textContent = t(k);
  });
  document.querySelectorAll<HTMLElement>('[data-i18n-ph]').forEach((el) => {
    const k = el.getAttribute('data-i18n-ph');
    if (k) el.setAttribute('placeholder', t(k));
  });
  document.querySelectorAll<HTMLElement>('[data-i18n-al]').forEach((el) => {
    const k = el.getAttribute('data-i18n-al');
    if (k) el.setAttribute('aria-label', t(k));
  });
  // language dropdown: trigger label + checked state on options
  const cur = LANGS.find((l) => l.id === current);
  const curEl = document.getElementById('lang-current');
  if (curEl && cur) curEl.textContent = cur.short;
  document.querySelectorAll<HTMLElement>('.lang-opt').forEach((o) => {
    const on = o.getAttribute('data-lang') === current;
    o.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  const trig = document.getElementById('lang-trigger');
  if (trig) trig.setAttribute('aria-label', cur ? cur.label : 'Language');
}

// Called once at startup: restore saved language, then paint the DOM.
export function bootI18n(): Lang {
  initLang(readStoredLang());
  applyI18n();
  return current;
}
