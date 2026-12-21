import { renderToString } from "react-dom/server";
import { useEffect, useRef, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region src/content/locales/en-US.json
var en_US_exports = /* @__PURE__ */ __exportAll({
	about: () => about$1,
	booking: () => booking$1,
	brand: () => brand$1,
	contact: () => contact$1,
	default: () => en_US_default,
	faq: () => faq$1,
	hero: () => hero$1,
	meta: () => meta$1,
	nav: () => nav$1,
	process: () => process$1,
	services: () => services$1,
	story: () => story$1,
	ui: () => ui$1,
	vineyard: () => vineyard$1,
	visit: () => visit$1,
	work: () => work$1
});
var brand$1 = {
	"name": "Lilac Arbor",
	"english": "紫藤酒庄",
	"mark": "L",
	"descriptor": "Hillside vineyard · Wisteria pergola",
	"copyright": "Lilac Arbor (fictional demo brand)"
};
var nav$1 = [
	{
		"label": "Home",
		"href": "#top",
		"page": "home"
	},
	{
		"label": "Story",
		"href": "#story",
		"page": "story"
	},
	{
		"label": "Vineyard",
		"href": "#vineyard",
		"page": "vineyard"
	},
	{
		"label": "Wines",
		"href": "#work",
		"page": "projects"
	},
	{
		"label": "Visit",
		"href": "#visit",
		"page": "visit"
	},
	{
		"label": "Book a visit",
		"href": "#contact",
		"page": "contact"
	}
];
var hero$1 = {
	"eyebrow": "Hillside vineyard · Wisteria pergola",
	"logo": "Lilac Arbor",
	"display": "Hung with light.",
	"cap": ["Wine and wisteria on the hill.", "Open for long summer nights."],
	"visitLabel": "Plan your visit",
	"title": ["Where the wisteria hangs", "Lilac Arbor"],
	"description": "In June the racemes drop from the wooden pergola and leave a clear path down the slope; the last light catches the leaves and the cellar door stays open. Lilac Arbor is a fictional brand — the flowers, the light and the wine are placeholder material for this demo.",
	"primary": "Book a visit",
	"secondary": "See the wines",
	"image": "images/canopy-poster.svg",
	"imageAlt": "Night illustration of a wisteria pergola over a hillside vineyard (demo artwork)",
	"caption": "Racemes hang like a corridor; the light waits at the end.",
	"scrollHint": "Scroll to walk the pergola",
	"soundLabel": "Toggle ambient sound"
};
var services$1 = {
	"eyebrow": "01 / Slopes and parcels",
	"title": "Every slope keeps\nits own temper.",
	"intro": "Aspect, pitch and soil depth are written down at every harvest. The parcels below are demo records.",
	"items": [
		{
			"id": "west-slope",
			"title": "West slope (sample)",
			"description": "The longest afternoon light on the property; it ripens fast and gives direct aromatics for the fresher white.",
			"tags": [
				"gravel topsoil",
				"afternoon sun",
				"sample"
			]
		},
		{
			"id": "terrace",
			"title": "Stone terraces (sample)",
			"description": "Three steps cut into an old retaining wall. Night wind comes up the valley and keeps acidity intact.",
			"tags": [
				"three steps",
				"night breeze",
				"sample"
			]
		},
		{
			"id": "pergola",
			"title": "Pergola strip (sample)",
			"description": "A narrow band under the wisteria corridor, dappled with shade, picked a few days later than the rest and kept for rosé.",
			"tags": [
				"trellis shade",
				"late pick",
				"sample"
			]
		}
	]
};
var work$1 = {
	"eyebrow": "02 / Current wines",
	"title": "From the pergola\nto the glass.",
	"intro": "The wines below are fictional demo records used to show the collection and detail pages. They do not represent real vintages, volumes, prices or sales.",
	"allLabel": "All",
	"pageTitle": "Wines",
	"items": [
		{
			"id": "canopy-white",
			"name": "Canopy White",
			"category": "White",
			"summary": "Chardonnay-led, with the cool of the slope early in the morning and a note of white blossom.",
			"image": "images/wine-canopy-white.svg",
			"imageAlt": "Canopy White · sample label artwork",
			"detail": "Demo wine: built for freshness rather than oak. Fermentation runs cool and the wine is bottled unfiltered so a hint of the hillside stays in the glass. Replace with the real blend, winemaking and ageing.",
			"deliverables": [
				"Two current whites (sample)",
				"A seat under the pergola",
				"25-minute estate walk (sample)"
			],
			"vintage": "2023 (sample)",
			"region": "West slope and terraces (sample)",
			"notes": [
				"Green apple, white flower, wet slate (sample)",
				"Crisp acidity, short finish (sample)",
				"Serve at 10–12°C (sample)"
			]
		},
		{
			"id": "canopy-red",
			"name": "Hillside Red",
			"category": "Red",
			"summary": "Pinot Noir: light, with dried petals and a trace of spice.",
			"image": "images/wine-canopy-red.svg",
			"imageAlt": "Hillside Red · sample label artwork",
			"detail": "Demo wine: a low whole-bunch ratio and a short maceration, aiming for clarity of colour and aroma rather than depth. Only neutral old barrels are used so the fruit stays in front.",
			"deliverables": [
				"Two current reds (sample)",
				"Cellar room walkthrough",
				"Bread and cheese (sample)"
			],
			"vintage": "2021 (sample)",
			"region": "Stone terraces (sample)",
			"notes": [
				"Cherry, dried rose, orange peel (sample)",
				"Fine tannin, medium body (sample)",
				"Slight chill helps (sample)"
			]
		},
		{
			"id": "long-night-rose",
			"name": "Long Night Rosé",
			"category": "Rosé",
			"summary": "A small late pick from the pergola strip — the glass for a summer evening.",
			"image": "images/wine-long-night-rose.svg",
			"imageAlt": "Long Night Rosé · sample label artwork",
			"detail": "Demo wine: direct press, cool fermentation, bright pink. The site never states volumes because the figures are fictional; a real record needs annual production and release details.",
			"deliverables": [
				"A glass and a walk of the corridor",
				"Evening session, 8 people (sample)",
				"Non-alcoholic option (sample)"
			],
			"vintage": "2023 (sample)",
			"region": "Pergola strip (sample)",
			"notes": ["Strawberry, watermelon rind, blossom (sample)", "Light and easy (sample)"]
		},
		{
			"id": "lilac-sparkling",
			"name": "Lilac Sparkling",
			"category": "Sparkling",
			"summary": "Base wine takes its second fermentation in the bottle and opens the visit.",
			"image": "images/wine-lilac-sparkling.svg",
			"imageAlt": "Lilac Sparkling · sample label artwork",
			"detail": "Demo wine: dosage and ageing months are left out on purpose. A real product record should add disgorgement date, residual sugar range and storage advice.",
			"deliverables": [
				"First glass on arrival (sample)",
				"Pergola path tour",
				"15-minute winemaking note (sample)"
			],
			"vintage": "Non-vintage (sample)",
			"region": "Mixed lots (sample)",
			"notes": ["Citrus peel, yeast bread (sample)", "Fine bubbles (sample)"]
		},
		{
			"id": "pergola-dessert",
			"name": "Pergola Late Harvest",
			"category": "Late harvest",
			"summary": "The fruit left on the vine under the trellis for the last few weeks of the year.",
			"image": "images/wine-pergola-dessert.svg",
			"imageAlt": "Pergola Late Harvest · sample label artwork",
			"detail": "Demo wine: tiny yields that depend on the weather, so no vintage or release date is promised here. A real entry needs sugar levels, how fermentation stopped and ageing.",
			"deliverables": [
				"One glass with a dessert pairing (sample)",
				"Autumn walk through the parcels",
				"Sample bottle (sample)"
			],
			"vintage": "2022 (sample)",
			"region": "Pergola strip (sample)",
			"notes": ["Honey, dried apricot, tangerine peel (sample)", "Sweet but held by acidity (sample)"]
		}
	]
};
var process$1 = {
	"eyebrow": "03 / How booking works",
	"title": "Four steps to a visit.",
	"items": [
		{
			"title": "Tell us when",
			"description": "Write with the date, the number of people, and whether you want to see the flowers."
		},
		{
			"title": "We confirm",
			"description": "Sessions depend on who is on site that day (this demo never replies)."
		},
		{
			"title": "Walk the slope",
			"description": "Start at the pergola entrance, pass the three sample parcels, end at the old store."
		},
		{
			"title": "Sit down and drink",
			"description": "A glass at the far end of the corridor; the rest of the time belongs to the sunset."
		}
	]
};
var about$1 = {
	"eyebrow": "04 / The estate",
	"title": "The pergola came\nbefore the winery.",
	"description": "Lilac Arbor is a fictional demo brand: an old stone path covered in wisteria, a small hillside vineyard, and a store converted into a tasting room. Wine tastes like a specific place, so this site talks about the slope and the flowers first.",
	"principles": [
		"Look after the land before talking about style",
		"Say what is uncertain; invent no awards or figures",
		"A visit is a walk, not a performance"
	]
};
var story$1 = {
	"pageTitle": "Estate story",
	"eyebrow": "OUR STORY · demo brand",
	"lead": "Lilac Arbor did not become an estate overnight. It began as an old stone path furred with wisteria, then came the first vines on the slope, and only after that a bottle we were willing to hand you.",
	"paragraphs": [
		"At first this was just a hillside growing other crops. The idea to plant vines came from something small — the grapes under the wisteria ripened later than anywhere else and tasted clearer. So we did not rush to rows: we set aside a single test plot beside the corridor, only to learn which vines the slope actually wanted.",
		"The first real harvest came after the test plot proved itself. There was barely any fruit, so we borrowed a friend's small press and a few old barrels, turned the grapes into wine, and for the first time tasted the slope speak for itself — slow, tight, with a shadow of wisteria.",
		"The stone store was converted later. Its thick walls hold their temperature, so nothing needs cooling in summer; we kept a few barrels ageing inside and built a long tasting table from replaced trellis timber, the old screw holes still in the top.",
		"Only after that did it grow. The test plot became several small parcels; volumes stayed low; we opened bookable visits so people willing to climb the slope could walk the arch and sit down to a glass. We never turned it into a polished line — grown slowly, made in small quantity, explained plainly. That is the whole story of how Lilac Arbor developed."
	],
	"timeline": [
		{
			"year": "2014",
			"title": "The stone path and the first wisteria",
			"description": "Sample year: the slope path is cleared and the old wisteria kept — the story starts with this arch."
		},
		{
			"year": "2016",
			"title": "The slope turns to vines: first test plot",
			"description": "A few rows are planted beside the corridor to watch how the site ripens — not winemaking yet."
		},
		{
			"year": "2018",
			"title": "The first real harvest",
			"description": "The test plot bears fruit. There is barely enough, so we borrow a friend's press and old barrels to make wine for the first time."
		},
		{
			"year": "2020",
			"title": "The store becomes a tasting room",
			"description": "Walls reinforced, a window cut, barrels left to age, one long table built, and friends begin to visit."
		},
		{
			"year": "2023",
			"title": "First small releases",
			"description": "The slope and the pergola are bottled and labelled — the first time we pour for others, not just ourselves."
		},
		{
			"year": "2025",
			"title": "Bookable visits open",
			"description": "The test plot grows into a few parcels and a visit route follows the arch; volumes stay small, but it is finally an estate."
		}
	],
	"quote": "During the weeks the wisteria is in flower, nobody on the slope needs to talk; the rest of the year we spend folding that quiet into the wine.",
	"signature": "— fictional founder, demo quotation"
};
var vineyard$1 = {
	"pageTitle": "Vineyard",
	"eyebrow": "01 / Vineyard",
	"title": "Slope, stone wall\nand a wisteria corridor.",
	"intro": "The figures below are placeholders that show what a vineyard page can hold; they are not real appellation data.",
	"facts": [
		{
			"label": "Altitude",
			"value": "380 m (sample)"
		},
		{
			"label": "Aspect",
			"value": "Gentle south slope (sample)"
		},
		{
			"label": "Soil",
			"value": "Gravel · limestone (sample)"
		},
		{
			"label": "Planted area",
			"value": "12 ha (sample)"
		},
		{
			"label": "Main varieties",
			"value": "Chardonnay · Pinot Noir (sample)"
		},
		{
			"label": "Wisteria corridor",
			"value": "120 m (sample)"
		}
	],
	"terraces": [
		{
			"title": "Coming up from the valley",
			"description": "The pitch eases then steepens; wind enters from the valley mouth and nights cool down fast, which is why the whites keep their acidity."
		},
		{
			"title": "What the old wall does",
			"description": "The wall stores heat by day and gives it back at night; the row against it is always a few days early."
		},
		{
			"title": "Wisteria and vines",
			"description": "The vines never climb the wisteria. There is a narrow ventilated strip in between — the one rule on this site that is fixed."
		}
	]
};
var visit$1 = {
	"pageTitle": "Visits and tastings",
	"eyebrow": "02 / Visit",
	"title": "Come when\nthe flowers are out.",
	"intro": "The experiences below are fictional samples used to demonstrate the content structure; prices, capacity and dates are deliberately not configured.",
	"note": "Demo note: this static site has no booking or form backend, so nothing is submitted, stored or sent.",
	"experiences": [
		{
			"id": "canopy-tasting",
			"title": "Pergola tasting (sample)",
			"duration": "About 90 minutes (sample)",
			"description": "Start under the wisteria, walk the three sample parcels, and finish at the far end of the corridor with a current wine.",
			"includes": [
				"Slope walk with notes",
				"Two current wines (sample)",
				"Non-alcoholic option (sample)"
			]
		},
		{
			"id": "harvest-walk",
			"title": "Harvest walk (sample)",
			"duration": "About 2 hours (sample)",
			"description": "Follow a picking morning: weighing at dawn, sorting, then a simple meal in the store.",
			"includes": [
				"Harvest floor, weather permitting",
				"Sorting table",
				"Simple meal (sample)"
			]
		},
		{
			"id": "night-dinner",
			"title": "Long table dinner (sample)",
			"duration": "Evening (sample)",
			"description": "The table is set under the pergola; four courses, four glasses, paced by the light. Capacity and dates are placeholders.",
			"includes": [
				"Four courses (sample)",
				"Four glasses (sample)",
				"Up to 12 guests (sample)"
			]
		}
	]
};
var booking$1 = {
	"pageTitle": "Contact and booking",
	"eyebrow": "04 / Contact and booking",
	"title": "Visits and booking",
	"description": "Visits are arranged in advance. The address, phone number and email below are obvious placeholders.",
	"addressLabel": "Address (sample)",
	"phoneLabel": "Phone (sample)",
	"hoursLabel": "Opening hours (sample)",
	"hours": [
		{
			"label": "Wednesday – Sunday",
			"value": "11:00 – 19:00 (sample)"
		},
		{
			"label": "Monday · Tuesday",
			"value": "Closed (sample)"
		},
		{
			"label": "June flowering",
			"value": "Extra weekend sessions (sample)"
		}
	],
	"note": "This is a demo page: contact details are placeholders and do not form a real booking channel or business promise."
};
var faq$1 = {
	"title": "Before you come",
	"items": [
		{
			"question": "Is this a real winery?",
			"answer": "No. Lilac Arbor is a fictional brand for this demo; the wines, vintages, experiences, opening hours and contact details are all placeholders."
		},
		{
			"question": "Why an animated pergola on the first screen?",
			"answer": "The hero redraws wisteria hanging down as a WebGL point cloud: the cursor pushes blossoms aside and brightens them, scrolling moves the camera deeper into the corridor, and hovering the main button scatters the clusters and lets them re-form. If WebGL is unavailable or you prefer reduced motion, a static pergola poster is shown instead."
		},
		{
			"question": "Can I book from the page?",
			"answer": "No. This is a static deployment without a form backend; the site only displays an example email address and never submits, stores or sends information."
		},
		{
			"question": "When do the flowers open?",
			"answer": "Every flowering window, session and capacity on these pages is an example used to demonstrate content structure. A real estate would confirm those against the weather and staffing."
		}
	]
};
var contact$1 = {
	"eyebrow": "LET'S MEET ON THE HILL",
	"title": "Come when\nthe flowers are out.",
	"description": "Write and tell us when you would like to come and how many of you there are. This demo has no booking system and the address is an example.",
	"emailLabel": "Send an email",
	"placeholder": "Contact email not configured",
	"note": "This site presents the fictional brand Lilac Arbor as a demo. Wines, vintages, experiences, opening hours and contact details are placeholder examples, not real business information."
};
var ui$1 = {
	"menu": "Open menu",
	"closeMenu": "Close menu",
	"viewProject": "View wine",
	"projectLabel": "Sample wine",
	"closeProject": "Close wine detail",
	"deliverables": "This tasting includes",
	"skip": "Skip to main content",
	"backTop": "Back to top",
	"navigation": "Main navigation",
	"categories": "Wine styles",
	"language": "Choose language",
	"home": "Home",
	"allProjects": "All wines",
	"backProjects": "Back to wines",
	"notFound": "Wine not found",
	"projectIntro": "About this wine",
	"languageCurrent": "Current language",
	"experienceDuration": "Duration",
	"experienceIncludes": "Includes",
	"vineyardFacts": "Vineyard at a glance",
	"storyTimeline": "Estate timeline (sample)",
	"demoLabel": "Demo content",
	"wineVintage": "Vintage",
	"wineRegion": "Parcel",
	"wineStyle": "Style",
	"wineNotes": "Tasting notes (sample)"
};
var meta$1 = {
	"title": "Lilac Arbor 紫藤酒庄 · Hillside vineyard and wisteria pergola",
	"description": "A fictional demo brand: the multi-page website of Lilac Arbor, with estate story, vineyard, sample wines, visits and placeholder booking details."
};
var en_US_default = {
	brand: brand$1,
	nav: nav$1,
	hero: hero$1,
	services: services$1,
	work: work$1,
	process: process$1,
	about: about$1,
	story: story$1,
	vineyard: vineyard$1,
	visit: visit$1,
	booking: booking$1,
	faq: faq$1,
	contact: contact$1,
	ui: ui$1,
	meta: meta$1
};
//#endregion
//#region src/content/locales/zh-CN.json
var zh_CN_exports = /* @__PURE__ */ __exportAll({
	about: () => about,
	booking: () => booking,
	brand: () => brand,
	contact: () => contact,
	default: () => zh_CN_default,
	faq: () => faq,
	hero: () => hero,
	meta: () => meta,
	nav: () => nav,
	process: () => process,
	services: () => services,
	story: () => story,
	ui: () => ui,
	vineyard: () => vineyard,
	visit: () => visit,
	work: () => work
});
var brand = {
	"name": "紫藤酒庄",
	"english": "LILAC ARBOR",
	"mark": "紫",
	"descriptor": "山坡葡萄园 · 紫藤花廊",
	"copyright": "Lilac Arbor 紫藤酒庄（虚构演示品牌）"
};
var nav = [
	{
		"label": "首页",
		"href": "#top",
		"page": "home"
	},
	{
		"label": "酒庄故事",
		"href": "#story",
		"page": "story"
	},
	{
		"label": "葡萄园",
		"href": "#vineyard",
		"page": "vineyard"
	},
	{
		"label": "酒款",
		"href": "#work",
		"page": "projects"
	},
	{
		"label": "参观体验",
		"href": "#visit",
		"page": "visit"
	},
	{
		"label": "联系预订",
		"href": "#contact",
		"page": "contact"
	}
];
var hero = {
	"eyebrow": "山坡葡萄园 · 紫藤花廊",
	"logo": "Lilac Arbor",
	"display": "Hung with light.",
	"cap": ["山坡上的葡萄与紫藤，", "长夏夜里，酒窖常开。"],
	"visitLabel": "规划一次到访",
	"title": ["紫藤垂落处", "Hung with light"],
	"description": "六月，花穗自头顶的木廊垂落，中央空出一条往坡下走的路；傍晚的叶片被最后一点光点亮，酒窖的门开着。这是一座虚构的酒庄——花、光与酒，都是留给演示的占位。",
	"primary": "预订参观",
	"secondary": "看看酒款",
	"image": "images/canopy-poster.svg",
	"imageAlt": "紫藤花廊与坡地葡萄园的夜色插画（演示素材）",
	"caption": "花穗垂落成廊，光在尽头等你。",
	"scrollHint": "向下滚动，穿过花廊",
	"soundLabel": "切换环境音"
};
var services = {
	"eyebrow": "01 / 坡地与地块",
	"title": "每一块坡地，\n都有自己的脾气。",
	"intro": "朝向、坡度与土层厚度的差别，被记进每一次采收。以下为演示地块。",
	"items": [
		{
			"id": "west-slope",
			"title": "西坡地块（示例）",
			"description": "午后光照最长的一片，成熟快，香气直接，用来做清爽型的白葡萄酒。",
			"tags": [
				"砾石表土",
				"下午光照",
				"示例"
			]
		},
		{
			"id": "terrace",
			"title": "石阶地块（示例）",
			"description": "依着老石墙改成的三层台阶，风从谷口上来，夜里凉，保留酸度。",
			"tags": [
				"三层台阶",
				"夜风",
				"示例"
			]
		},
		{
			"id": "pergola",
			"title": "花廊地块（示例）",
			"description": "紫藤长廊下方的窄条地，叶影斑驳，采收比别处晚几天，留作桃红。",
			"tags": [
				"藤架遮阴",
				"晚采",
				"示例"
			]
		}
	]
};
var work = {
	"eyebrow": "02 / 当前酒款",
	"title": "从花廊到\n杯中的季节。",
	"intro": "以下为虚构的演示酒款，用来展示集合页与详情页结构，不代表真实年份、产量、价格或销售。",
	"allLabel": "全部",
	"pageTitle": "酒款",
	"items": [
		{
			"id": "canopy-white",
			"name": "花廊白",
			"category": "白葡萄酒",
			"summary": "霞多丽为主，带一点清晨坡地的凉意与白花气息。",
			"image": "images/wine-canopy-white.svg",
			"imageAlt": "花廊白 · 示例酒标插画",
			"detail": "演示酒款：以清爽为主，不强调橡木。发酵在低温下完成，装瓶前不过滤，让酒保留一点坡地的矿物感。替换为真实酒款时，请填写实际的品种比例、发酵与陈酿方式。",
			"deliverables": [
				"两款当期白葡萄酒",
				"花廊下的座位",
				"25 分钟庄园讲解（示例）"
			],
			"vintage": "2023（示例）",
			"region": "西坡与石阶地块（示例）",
			"notes": [
				"青苹果、白花、湿石板（示例）",
				"酸度清爽、收口短（示例）",
				"适饮温度 10–12℃（示例）"
			]
		},
		{
			"id": "canopy-red",
			"name": "坡地红",
			"category": "红葡萄酒",
			"summary": "黑皮诺，轻盈、带干花瓣与一点点香料。",
			"image": "images/wine-canopy-red.svg",
			"imageAlt": "坡地红 · 示例酒标插画",
			"detail": "演示酒款：整串比例不高，浸皮时间短，追求的是颜色和香气的清楚，而不是浓度。木桶只用中性旧桶，避免盖过果香。",
			"deliverables": [
				"两款当期红葡萄酒",
				"酒窖旧库房讲解",
				"佐酒面包与奶酪（示例）"
			],
			"vintage": "2021（示例）",
			"region": "石阶地块（示例）",
			"notes": [
				"樱桃、干玫瑰、橙皮（示例）",
				"单宁细、酒体中等（示例）",
				"可略微冰镇后饮用（示例）"
			]
		},
		{
			"id": "long-night-rose",
			"name": "长夜桃红",
			"category": "桃红",
			"summary": "花廊地块晚采的少量桃红，夏日傍晚的那一杯。",
			"image": "images/wine-long-night-rose.svg",
			"imageAlt": "长夜桃红 · 示例酒标插画",
			"detail": "演示酒款：直接压榨、低温发酵，保留明亮的粉色与果香。产量在页面里从不标注，因为这是虚构数据；真实酒款请补充年份产量与发售方式。",
			"deliverables": [
				"一杯桃红与一段长廊",
				"傍晚场次限 8 人（示例）",
				"无酒精气泡替代（示例）"
			],
			"vintage": "2023（示例）",
			"region": "花廊地块（示例）",
			"notes": ["草莓、西瓜皮、花香（示例）", "轻盈、易饮（示例）"]
		},
		{
			"id": "lilac-sparkling",
			"name": "紫藤气泡",
			"category": "气泡",
			"summary": "基础酒液在瓶中完成二次发酵，作为开场的迎宾酒。",
			"image": "images/wine-lilac-sparkling.svg",
			"imageAlt": "紫藤气泡 · 示例酒标插画",
			"detail": "演示酒款：不标注残糖与陈酿月份，只提供结构示例。真实产品需要补充 disgorgement 日期、残糖区间与储存建议。",
			"deliverables": [
				"到店第一杯（示例）",
				"花廊步道导览",
				"15 分钟酿造说明（示例）"
			],
			"vintage": "无年份（示例）",
			"region": "混批（示例）",
			"notes": ["柑橘皮、酵母面包（示例）", "气泡细密（示例）"]
		},
		{
			"id": "pergola-dessert",
			"name": "廊下晚收",
			"category": "晚收甜白",
			"summary": "藤架下最后几周留下的果，甜度与酸度一起收尾。",
			"image": "images/wine-pergola-dessert.svg",
			"imageAlt": "廊下晚收 · 示例酒标插画",
			"detail": "演示酒款：小批量、依赖当年天气，因此页面不承诺年份与发售时间。真实酒款请填写含糖量、发酵终止方式与陈酿时长。",
			"deliverables": [
				"一杯晚收与甜点搭配（示例）",
				"秋收步道讲解",
				"样品小瓶装（示例）"
			],
			"vintage": "2022（示例）",
			"region": "花廊地块（示例）",
			"notes": ["蜂蜜、杏干、橘皮（示例）", "甜度明显但酸度支撑（示例）"]
		}
	]
};
var process = {
	"eyebrow": "03 / 预订方式",
	"title": "四步，把一次到访安排好。",
	"items": [
		{
			"title": "说明时间",
			"description": "写信告诉我们你想来的日期与人数，以及是否想看花开。"
		},
		{
			"title": "确认场次",
			"description": "按当日人手回复可安排的时段与路线（演示站点不会真正回复）。"
		},
		{
			"title": "走一遍坡地",
			"description": "从花廊入口出发，经过三块示例地块到旧库房。"
		},
		{
			"title": "坐下来喝",
			"description": "在长廊尽头喝一杯，剩下的时间留给晚霞。"
		}
	]
};
var about = {
	"eyebrow": "04 / 酒庄故事",
	"title": "先有花廊，\n后有酒庄。",
	"description": "紫藤酒庄是一个虚构的演示品牌：一条被紫藤覆盖的老石径、坡地上的小片葡萄园、一间改成品鉴室的库房。我们相信酒的味道来自一个具体的地方，所以页面先讲坡地与花廊，再讲酒。",
	"principles": [
		"先照顾土地，再谈风格",
		"讲清楚不确定的事，不编造荣誉与数字",
		"把到访当作一次散步，而不是一场表演"
	]
};
var story = {
	"pageTitle": "酒庄故事",
	"eyebrow": "OUR STORY · 演示品牌",
	"lead": "紫藤酒庄不是一夜之间成为酒庄的。它先是一条长满紫藤的老石径，然后是坡地上第一批葡萄藤，再然后，才是一瓶被我们敢递到你手里的酒。",
	"paragraphs": [
		"最初这里只是坡地，种着别的作物。改种葡萄的念头来自一件小事——花廊下的葡萄熟得比别处晚，风味却更清楚。于是我们没有急着成片种植，先在长廊旁辟出一小片试验地，只为弄明白这片坡到底适合哪种藤。",
		"第一次认真采收是在试验地见收成之后。那年量很少，我们借朋友的小型压榨和几只旧桶，把葡萄变成了酒，也第一次尝到「这片地自己说话」的味道——慢、紧、带着紫藤的影子。",
		"库房是后来才改的。石墙厚、温度稳，夏天不必额外降温，于是我们留了几只桶在里面陈年，用换下的藤架木料做了张品鉴长桌，桌面还留着当年的钉孔。",
		"再往后才是发展：试验地扩成几小片坡地，量依旧不大；开放了预约参观，让愿意上山的人顺着花廊走一趟、坐下喝一杯。我们没有把它做成精致的流水线，种得慢、做得少、讲得直白——这正是紫藤酒庄一路走来的样子。"
	],
	"timeline": [
		{
			"year": "2014",
			"title": "老石径与第一架紫藤",
			"description": "示例年份：清理出一条可通行的坡地步道，保留原有的紫藤——故事从这条花廊开始。"
		},
		{
			"year": "2016",
			"title": "坡地改种葡萄：第一片试验地",
			"description": "在花廊旁种下少量苗木，只为观察这片坡的成熟节奏，暂时还谈不上酿酒。"
		},
		{
			"year": "2018",
			"title": "第一次认真采收",
			"description": "试验地见了收成。量很小，我们借朋友的小压榨和旧木桶，把葡萄第一次变成了酒。"
		},
		{
			"year": "2020",
			"title": "库房改成品鉴室",
			"description": "加固石墙、开窗，留桶陈年，用换下的藤架木料做了一张长桌，开始接待朋友。"
		},
		{
			"year": "2023",
			"title": "以小批量第一次出品",
			"description": "把坡地与花廊的酒装成几瓶，写下第一个演示酒标——从自家喝到愿意递给别人。"
		},
		{
			"year": "2025",
			"title": "开放预约参观",
			"description": "试验地扩成几片坡地，顺着花廊修了参观动线；量依旧不大，但酒庄终于成了酒庄。"
		}
	],
	"quote": "紫藤开花的那几周，坡地上不需要说话；剩下的时间，我们用来把它慢慢酿进酒里。",
	"signature": "—— 虚构创始人的演示语录"
};
var vineyard = {
	"pageTitle": "葡萄园",
	"eyebrow": "01 / 葡萄园",
	"title": "坡地、石墙\n与一条紫藤长廊。",
	"intro": "下面的数字是演示占位，用来说明葡萄园页面能承载什么内容，不代表真实产区指标。",
	"facts": [
		{
			"label": "海拔",
			"value": "示例 380 米"
		},
		{
			"label": "坡向",
			"value": "南向缓坡（示例）"
		},
		{
			"label": "土壤",
			"value": "砾石 · 石灰岩（示例）"
		},
		{
			"label": "种植面积",
			"value": "示例 12 公顷"
		},
		{
			"label": "主要品种",
			"value": "霞多丽 · 黑皮诺（示例）"
		},
		{
			"label": "紫藤长廊",
			"value": "示例 120 米"
		}
	],
	"terraces": [
		{
			"title": "从谷口上来",
			"description": "坡度先缓后陡，风从谷口灌进来，夜里降温快，白葡萄酒的酸度因此留得住。"
		},
		{
			"title": "老石墙的作用",
			"description": "墙白天吸热、夜里放热，紧贴墙根的一行总是先成熟几天。"
		},
		{
			"title": "花廊与葡萄",
			"description": "紫藤不攀附葡萄架，两者之间有窄窄的通风带——这是页面里唯一写死的规则。"
		}
	]
};
var visit = {
	"pageTitle": "参观体验",
	"eyebrow": "02 / 参观体验",
	"title": "在花开的时候\n来一次。",
	"intro": "以下体验为虚构示例，用于演示内容结构；价格、名额与档期均未配置。",
	"note": "演示说明：本站没有预订或表单后端，点击不会提交、保存或发送任何信息。",
	"experiences": [
		{
			"id": "canopy-tasting",
			"title": "花廊品鉴（示例）",
			"duration": "约 90 分钟（示例）",
			"description": "从紫藤长廊出发，走过三块示例地块，最后在长廊尽头坐下喝一杯当期酒款。",
			"includes": [
				"坡地步道讲解",
				"两款当期酒（示例）",
				"无酒精替代（示例）"
			]
		},
		{
			"id": "harvest-walk",
			"title": "采收季步行（示例）",
			"duration": "约 2 小时（示例）",
			"description": "在采收周跟着团队走一遍：清晨称重、分拣，然后在库房里吃一顿简餐。",
			"includes": [
				"采收现场（视天气）",
				"分拣台体验",
				"库房简餐（示例）"
			]
		},
		{
			"id": "night-dinner",
			"title": "长桌夜宴（示例）",
			"duration": "傍晚至夜间（示例）",
			"description": "长桌摆在花廊下，几道菜配几杯酒，节奏跟着晚霞走。名额与日期均为占位。",
			"includes": [
				"四道菜（示例）",
				"配酒四杯（示例）",
				"限 12 人（示例）"
			]
		}
	]
};
var booking = {
	"pageTitle": "联系与预订",
	"eyebrow": "04 / 联系与预订",
	"title": "到访与预订",
	"description": "参观需要提前安排。下面的地址、电话与邮箱都是明显的示例值。",
	"addressLabel": "地址（示例）",
	"phoneLabel": "电话（示例）",
	"hoursLabel": "示例开放时间",
	"hours": [
		{
			"label": "周三 — 周日",
			"value": "11:00 — 19:00（示例）"
		},
		{
			"label": "周一 · 周二",
			"value": "不开放（示例）"
		},
		{
			"label": "六月花季",
			"value": "周末加开场次（示例）"
		}
	],
	"note": "本页为演示内容，联系信息均为占位，不构成真实的预订渠道或经营承诺。"
};
var faq = {
	"title": "来之前，你可能想问",
	"items": [
		{
			"question": "这是真的酒庄吗？",
			"answer": "不是。Lilac Arbor 紫藤酒庄是一个虚构的演示品牌，站内的酒款、年份、体验、开放时间与联系方式都是占位示例。"
		},
		{
			"question": "为什么首页要做一个会动的花廊？",
			"answer": "首屏用 WebGL 点云重画了「紫藤垂落」这件事：光标推开花簇、向下滚动会让镜头往花廊深处走、悬停主按钮时花穗会散开再聚回。若你的设备不支持 WebGL 或开启了「减少动态效果」，首屏会自动改用静态花廊海报。"
		},
		{
			"question": "可以在页面上直接预订吗？",
			"answer": "不能。当前部署是纯静态站点，没有表单后端；页面只会把邮件地址显示出来，不会提交、保存或发送任何信息。"
		},
		{
			"question": "花开的时间怎么定？",
			"answer": "页面里所有花季、场次与名额都是示例，用来演示内容结构。真实酒庄需要按当年天气与人力另行确认。"
		}
	]
};
var contact = {
	"eyebrow": "LET'S MEET ON THE HILL",
	"title": "在花开的时候\n见一面。",
	"description": "写信告诉我们你想来的时间与人数。演示站点没有预订系统，邮件地址为示例。",
	"emailLabel": "通过邮件联系",
	"placeholder": "联系邮箱待配置",
	"note": "本站为虚构品牌「Lilac Arbor 紫藤酒庄」的演示站点，酒款、年份、体验、开放时间与联系方式均为占位示例，不构成真实经营信息。"
};
var ui = {
	"menu": "打开导航",
	"closeMenu": "关闭导航",
	"viewProject": "查看酒款",
	"projectLabel": "示例酒款",
	"closeProject": "关闭酒款详情",
	"deliverables": "这次品鉴包含",
	"skip": "跳到主要内容",
	"backTop": "回到顶部",
	"navigation": "主要导航",
	"categories": "酒款类型",
	"language": "选择语言",
	"home": "首页",
	"allProjects": "查看全部酒款",
	"backProjects": "返回酒款列表",
	"notFound": "未找到这款酒",
	"projectIntro": "关于这款酒",
	"languageCurrent": "当前语言",
	"experienceDuration": "建议时长",
	"experienceIncludes": "包含",
	"vineyardFacts": "葡萄园速览",
	"storyTimeline": "酒庄年表（示例）",
	"demoLabel": "演示内容",
	"wineVintage": "年份",
	"wineRegion": "产区",
	"wineStyle": "类型",
	"wineNotes": "品鉴笔记（示例）"
};
var meta = {
	"title": "Lilac Arbor 紫藤酒庄 · 山坡葡萄园与紫藤花廊",
	"description": "虚构演示品牌：紫藤酒庄多页官网，包含酒庄故事、葡萄园、示例酒款、参观体验与示例预订信息。"
};
var zh_CN_default = {
	brand,
	nav,
	hero,
	services,
	work,
	process,
	about,
	story,
	vineyard,
	visit,
	booking,
	faq,
	contact,
	ui,
	meta
};
var config_default = {
	defaultLocale: "zh-CN",
	locales: [{
		"code": "zh-CN",
		"label": "简体中文",
		"prefix": "zh"
	}, {
		"code": "en-US",
		"label": "English",
		"prefix": "en"
	}]
};
var business_default = {
	email: "hello@lilac-arbor.example",
	phone: "+00 000 0000 000",
	address: "示例市示例区山坡路 0 号（虚构地址，仅作演示）"
};
//#endregion
//#region src/pages/registry.json
var registry_default = [
	{
		"id": "home",
		"path": "",
		"component": "HomePage",
		"title": "meta.title"
	},
	{
		"id": "projects",
		"path": "wines/",
		"component": "ProjectsPage",
		"title": "work.pageTitle"
	},
	{
		"id": "project",
		"path": "wines/{id}/",
		"component": "ProjectPage",
		"collection": "work.items",
		"title": "name",
		"description": "summary"
	},
	{
		"id": "story",
		"path": "story/",
		"component": "StoryPage",
		"title": "story.pageTitle"
	},
	{
		"id": "vineyard",
		"path": "vineyard/",
		"component": "VineyardPage",
		"title": "vineyard.pageTitle"
	},
	{
		"id": "visit",
		"path": "visit/",
		"component": "VisitPage",
		"title": "visit.pageTitle"
	},
	{
		"id": "contact",
		"path": "booking/",
		"component": "ContactPage",
		"title": "booking.title"
	}
];
//#endregion
//#region src/content/routes.js
var segment = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function validateConfig(config) {
	if (!config.locales.length || !config.locales.some((item) => item.code === config.defaultLocale)) throw new Error("Invalid defaultLocale");
	const codes = /* @__PURE__ */ new Set();
	const prefixes = /* @__PURE__ */ new Set();
	for (const entry of config.locales) {
		if (!/^[a-zA-Z]{2,8}(?:-[a-zA-Z0-9]{2,8})*$/.test(entry.code) || codes.has(entry.code)) throw new Error("Invalid or duplicate locale code");
		if (!segment.test(entry.prefix) || prefixes.has(entry.prefix)) throw new Error("Invalid or duplicate locale prefix");
		codes.add(entry.code);
		prefixes.add(entry.prefix);
	}
}
function routePath(config, locale, page = "home", project = "", definitions = registry_default) {
	validateConfig(config);
	const entry = config.locales.find((item) => item.code === locale);
	if (!entry) throw new Error(`Unknown locale: ${locale}`);
	const definition = definitions.find((item) => item.id === page);
	if (!definition) throw new Error(`Unknown page: ${page}`);
	let path = definition.path;
	if (path.includes("{id}")) {
		if (!segment.test(project)) throw new Error("Invalid content slug");
		path = path.replace("{id}", project);
	}
	if (path && (!path.endsWith("/") || !path.slice(0, -1).split("/").every((value) => segment.test(value)))) throw new Error("Invalid page path");
	return `${locale === config.defaultLocale ? "" : entry.prefix + "/"}${path}`;
}
function rootPrefix(path) {
	return "../".repeat(path.split("/").filter(Boolean).length) || "./";
}
var dictionaries = Object.fromEntries(Object.entries(/* @__PURE__ */ Object.assign({
	"./locales/en-US.json": en_US_exports,
	"./locales/zh-CN.json": zh_CN_exports
})).map(([path, module]) => [path.slice(10, -5), module.default]));
var business = business_default;
validateConfig(config_default);
for (const entry of config_default.locales) if (!dictionaries[entry.code]) throw new Error(`Missing locale: ${entry.code}`);
var locales = config_default.locales;
var locale = config_default.defaultLocale;
var site = dictionaries[locale];
var page = "home";
var projectId = "";
var relativeRoot = "./";
function configurePage(language, kind, id = "") {
	if (!dictionaries[language]) throw new Error(`Missing locale: ${language}`);
	const path = routePath(config_default, language, kind, id);
	locale = language;
	site = dictionaries[language];
	page = kind;
	projectId = id;
	relativeRoot = rootPrefix(path);
}
if (typeof document !== "undefined") {
	const data = document.documentElement.dataset;
	configurePage(document.documentElement.lang, data.page ?? "home", data.project ?? "");
}
var asset = (path) => `${relativeRoot}${path}`;
var localizedPath = (language, kind = page, id = projectId) => `${relativeRoot}${routePath(config_default, language, kind, id)}`;
//#endregion
//#region src/components/LanguageMenu.tsx
function LanguageMenu() {
	const [open, setOpen] = useState(false);
	const root = useRef(null);
	useEffect(() => {
		if (!open) return;
		const outside = (event) => {
			if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
		};
		document.addEventListener("pointerdown", outside);
		return () => document.removeEventListener("pointerdown", outside);
	}, [open]);
	return /* @__PURE__ */ jsxs("div", {
		className: "language-menu",
		ref: root,
		onBlur: (event) => {
			if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
		},
		children: [/* @__PURE__ */ jsxs("button", {
			type: "button",
			className: "language-trigger",
			"aria-label": site.ui.language,
			"aria-expanded": open,
			"aria-controls": "language-options",
			onClick: () => setOpen(!open),
			children: [
				/* @__PURE__ */ jsxs("svg", {
					width: "17",
					height: "17",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.5",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ jsx("circle", {
							cx: "12",
							cy: "12",
							r: "9"
						}),
						/* @__PURE__ */ jsx("ellipse", {
							cx: "12",
							cy: "12",
							rx: "4",
							ry: "9"
						}),
						/* @__PURE__ */ jsx("path", { d: "M3 12h18" })
					]
				}),
				locales.find((item) => item.code === locale)?.label,
				/* @__PURE__ */ jsx("span", {
					className: "language-chevron",
					"aria-hidden": "true",
					children: "⌄"
				})
			]
		}), open && /* @__PURE__ */ jsx("ul", {
			id: "language-options",
			className: "language-options",
			"aria-label": site.ui.language,
			children: locales.map((item) => {
				return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
					href: localizedPath(item.code),
					onClick: (event) => {
						const hash = window.location.hash;
						if (hash && document.getElementById(hash.slice(1))) event.currentTarget.hash = hash;
					},
					lang: item.code,
					hrefLang: item.code,
					"aria-current": locale === item.code ? "true" : void 0,
					children: [item.label, /* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						children: locale === item.code ? "✓" : ""
					})]
				}) }, item.code);
			})
		})]
	});
}
//#endregion
//#region src/content/links.ts
function pageUrl(page = "home", params = {}, hash = "") {
	return `${localizedPath(locale, page, params.id ?? "")}${hash}`;
}
var homeLink = (hash) => page === "home" ? hash : pageUrl("home", {}, hash);
//#endregion
//#region src/components/Arrow.tsx
function Arrow({ diagonal = false }) {
	return /* @__PURE__ */ jsx("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.5",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", { d: diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6" })
	});
}
//#endregion
//#region src/components/Header.tsx
function Header() {
	const [open, setOpen] = useState(false);
	const overlay = page === "home";
	const [solid, setSolid] = useState(false);
	useEffect(() => {
		if (!overlay) return;
		const onScroll = () => setSolid(window.scrollY > 64);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [overlay]);
	useEffect(() => {
		if (!open) return;
		const escape = (event) => {
			if (event.key === "Escape") {
				setOpen(false);
				document.getElementById("nav-toggle")?.focus();
			}
		};
		document.addEventListener("keydown", escape);
		return () => document.removeEventListener("keydown", escape);
	}, [open]);
	return /* @__PURE__ */ jsx("header", {
		className: [
			"header",
			overlay ? "header--overlay" : "",
			overlay && solid ? "is-solid" : ""
		].filter(Boolean).join(" "),
		children: /* @__PURE__ */ jsxs("div", {
			className: "container header-inner",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: pageUrl(),
					className: "brand",
					"aria-label": `${site.brand.name} · ${site.ui.backTop}`,
					children: [/* @__PURE__ */ jsx("span", {
						className: "brand-mark",
						"aria-hidden": "true",
						children: site.brand.mark
					}), /* @__PURE__ */ jsxs("span", { children: [site.brand.name, /* @__PURE__ */ jsx("small", { children: site.brand.english })] })]
				}),
				/* @__PURE__ */ jsx(LanguageMenu, {}),
				/* @__PURE__ */ jsxs("button", {
					id: "nav-toggle",
					type: "button",
					className: "nav-toggle",
					"aria-expanded": open,
					"aria-controls": "main-nav",
					onClick: () => setOpen(!open),
					children: [open ? site.ui.closeMenu : site.ui.menu, /* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						children: open ? "×" : "☰"
					})]
				}),
				/* @__PURE__ */ jsxs("nav", {
					id: "main-nav",
					className: open ? "navigation is-open" : "navigation",
					"aria-label": site.ui.navigation,
					children: [site.nav.map((link) => /* @__PURE__ */ jsx("a", {
						href: link.page ? pageUrl(link.page) : link.href === "#work" ? pageUrl("projects") : homeLink(link.href),
						onClick: () => setOpen(false),
						children: link.label
					}, link.href)), /* @__PURE__ */ jsxs("a", {
						href: pageUrl("contact"),
						className: "nav-contact",
						onClick: () => setOpen(false),
						children: [site.hero.primary, /* @__PURE__ */ jsx(Arrow, { diagonal: true })]
					})]
				})
			]
		})
	});
}
//#endregion
//#region src/sections/Contact.tsx
function Contact() {
	const email = business.email;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("section", {
		id: "contact",
		className: "contact-section",
		children: /* @__PURE__ */ jsxs("div", {
			className: "container contact-inner",
			children: [/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("p", {
					className: "eyebrow",
					children: site.contact.eyebrow
				}),
				/* @__PURE__ */ jsx("h2", { children: site.contact.title }),
				/* @__PURE__ */ jsx("p", { children: site.contact.description })
			] }), /* @__PURE__ */ jsxs("div", {
				className: "contact-action",
				children: [email ? /* @__PURE__ */ jsxs("a", {
					className: "button primary",
					href: `mailto:${email}`,
					children: [site.contact.emailLabel, /* @__PURE__ */ jsx(Arrow, { diagonal: true })]
				}) : /* @__PURE__ */ jsxs("span", {
					className: "contact-placeholder",
					children: [site.contact.placeholder, /* @__PURE__ */ jsx(Arrow, { diagonal: true })]
				}), /* @__PURE__ */ jsx("p", { children: email ?? site.brand.descriptor })]
			})]
		})
	}), /* @__PURE__ */ jsxs("footer", {
		className: "container footer",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "footer-top",
			children: [/* @__PURE__ */ jsxs("span", {
				className: "footer-brand",
				children: [site.brand.name, /* @__PURE__ */ jsx("small", { children: site.brand.english })]
			}), /* @__PURE__ */ jsxs("a", {
				href: "#top",
				children: [site.ui.backTop, /* @__PURE__ */ jsx(Arrow, { diagonal: true })]
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "footer-bottom",
			children: [/* @__PURE__ */ jsxs("span", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" ",
				site.brand.copyright
			] }), /* @__PURE__ */ jsx("p", { children: site.contact.note })]
		})]
	})] });
}
//#endregion
//#region src/canopy/palette.js
var PALETTE = {
	lilac: "#9C7BE0",
	lilacLight: "#DCC8FF",
	violet: "#6E4FC8",
	rose: "#D8466E",
	pink: "#FF7FB0",
	pinkLight: "#FFC2DE",
	peach: "#F0A060",
	peachLight: "#FFD8A8",
	wine: "#762648",
	bronze: "#703E28",
	plum: "#4E2860",
	magenta: "#E8489E",
	magentaDeep: "#C21F7E",
	gold: "#FFB347",
	goldHot: "#FFD98A",
	sparkle: "#FFE0C0"
};
var PETAL_COLORS = [
	["#c93a7c", "#ffc2de"],
	["#d8466e", "#ffd0d9"],
	["#7c4ad0", "#e0cbff"],
	["#e2804a", "#ffdcb4"],
	["#b0378f", "#ffb3e0"]
];
var clamp = (value, low, high) => Math.min(Math.max(value, low), high);
var lerp = (a, b, t) => a + (b - a) * t;
var smoothstep = (t) => t * t * (3 - 2 * t);
var easeTo = (current, target, rate, dt) => current + (target - current) * clamp(1 - Math.exp(-rate * dt), 0, 1);
function rng(seed) {
	let state = seed >>> 0 || 1;
	return () => {
		state ^= state << 13;
		state ^= state >>> 17;
		state ^= state << 5;
		state >>>= 0;
		return state / 4294967296;
	};
}
var hash2 = (x, y, seed) => {
	let h = x * 374761393 + y * 668265263 + seed * 1274126177 | 0;
	h = (h ^ h >>> 13) * 1274126177;
	return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
function valueNoise(x, y, seed = 7) {
	const xi = Math.floor(x);
	const yi = Math.floor(y);
	const xf = x - xi;
	const yf = y - yi;
	const u = xf * xf * (3 - 2 * xf);
	const v = yf * yf * (3 - 2 * yf);
	const a = hash2(xi, yi, seed);
	const b = hash2(xi + 1, yi, seed);
	const c = hash2(xi, yi + 1, seed);
	const d = hash2(xi + 1, yi + 1, seed);
	return lerp(lerp(a, b, u), lerp(c, d, u), v);
}
function fbm(x, y, seed = 7) {
	let total = 0;
	let amplitude = .5;
	let frequency = 1;
	for (let octave = 0; octave < 4; octave += 1) {
		total += valueNoise(x * frequency, y * frequency, seed + octave * 31) * amplitude;
		amplitude *= .5;
		frequency *= 2.03;
	}
	return total / .9375;
}
function floorY(u, z) {
	const across = 1 - .86 * Math.pow(clamp(Math.abs(u), 0, 1.25), 1.25);
	const swell = .1 * Math.sin(z * .055 + u * 1.7) + .06 * Math.sin(z * .019 - u);
	return -(.74 * across + swell);
}
var pathY = (z) => floorY(0, z) + .3;
var pathX = (z) => .17 * Math.sin(z * .031) + .07 * Math.sin(z * .012 + 1.3);
var CELL_W = 187.5;
var CELL_H = 187.4;
var SHEET_W = 1500;
var SHEET_H = 1312;
var canvas = (w, h) => {
	const c = document.createElement("canvas");
	c.width = w;
	c.height = h;
	return c;
};
var hex = (value) => {
	const n = parseInt(value.slice(1), 16);
	return [
		n >> 16 & 255,
		n >> 8 & 255,
		n & 255
	];
};
var rgba = (value, alpha) => {
	const [r, g, b] = hex(value);
	return `rgba(${r},${g},${b},${alpha})`;
};
function raceme(ctx, size, colors, random, options = {}) {
	const { length = .92, topWidth = .44, curve = .16 } = options;
	const cx = size / 2;
	const top = size * .06;
	const total = size * length;
	const rows = Math.round(total / (size * .035));
	ctx.save();
	ctx.strokeStyle = rgba(colors.stem, .55);
	ctx.lineWidth = size * .012;
	ctx.beginPath();
	ctx.moveTo(cx, top - size * .03);
	ctx.quadraticCurveTo(cx + size * curve * .3, top + total * .3, cx, top + total);
	ctx.stroke();
	for (let i = 0; i < rows; i += 1) {
		const t = i / (rows - 1);
		const y = top + total * t;
		const width = topWidth * size * (1 - t * .82) * (.86 + random() * .28);
		const offset = Math.sin(t * 3.1) * size * curve * .5;
		const beads = Math.max(1, Math.round(3 - t * 2));
		for (let b = 0; b < beads; b += 1) {
			const px = cx + offset + (beads === 1 ? 0 : (b / (beads - 1) - .5) * width);
			const r = size * (.028 + .016 * (1 - t)) * (.8 + random() * .4);
			const colour = t < .25 ? colors.deep : t < .62 ? colors.mid : colors.light;
			const g = ctx.createRadialGradient(px - r * .35, y - r * .4, r * .15, px, y, r);
			g.addColorStop(0, rgba(colors.light, .95));
			g.addColorStop(.45, rgba(colour, .9));
			g.addColorStop(1, rgba(colors.deep, .05));
			ctx.fillStyle = g;
			ctx.beginPath();
			ctx.ellipse(px, y + (random() - .5) * size * .01, r, r * .92, 0, 0, Math.PI * 2);
			ctx.fill();
		}
	}
	const haze = ctx.createLinearGradient(cx, top, cx, top + total);
	haze.addColorStop(0, rgba(colors.mid, .3));
	haze.addColorStop(1, rgba(colors.light, 0));
	ctx.globalCompositeOperation = "lighter";
	ctx.fillStyle = haze;
	ctx.beginPath();
	ctx.ellipse(cx, top + total * .3, topWidth * size * .75, total * .42, 0, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function grapes(ctx, size, random) {
	const cx = size / 2;
	const top = size * .1;
	ctx.save();
	ctx.strokeStyle = rgba(PALETTE.bronze, .7);
	ctx.lineWidth = size * .018;
	ctx.beginPath();
	ctx.moveTo(cx, size * .02);
	ctx.quadraticCurveTo(cx + size * .03, top + size * .06, cx, top + size * .1);
	ctx.stroke();
	for (const [dx, dy, r] of [
		[
			0,
			.24,
			.115
		],
		[
			-.1,
			.34,
			.11
		],
		[
			.1,
			.34,
			.11
		],
		[
			-.17,
			.46,
			.105
		],
		[
			0,
			.46,
			.115
		],
		[
			.17,
			.46,
			.105
		],
		[
			-.09,
			.58,
			.1
		],
		[
			.09,
			.58,
			.1
		],
		[
			0,
			.7,
			.09
		]
	]) {
		const px = cx + dx * size;
		const py = dy * size;
		const rad = r * size * (.9 + random() * .2);
		const g = ctx.createRadialGradient(px - rad * .4, py - rad * .45, rad * .12, px, py, rad);
		g.addColorStop(0, rgba(PALETTE.peachLight, .98));
		g.addColorStop(.5, rgba(PALETTE.peach, .92));
		g.addColorStop(1, rgba(PALETTE.wine, .55));
		ctx.fillStyle = g;
		ctx.beginPath();
		ctx.arc(px, py, rad, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
}
function spray(ctx, size, colors, random) {
	const cx = size / 2;
	ctx.save();
	ctx.strokeStyle = rgba(colors.stem, .5);
	ctx.lineWidth = size * .012;
	ctx.beginPath();
	ctx.moveTo(cx, size * .05);
	ctx.quadraticCurveTo(cx + size * .14, size * .45, cx - size * .04, size * .86);
	ctx.stroke();
	const flowers = 7;
	for (let i = 0; i < flowers; i += 1) {
		const t = .16 + i / (flowers - 1) * .72;
		const x = cx + Math.sin(t * 3.4) * size * .15 + (random() - .5) * size * .06;
		const y = size * t;
		const r = size * (.05 + .035 * (1 - t)) * (.85 + random() * .35);
		const petals = 5;
		for (let p = 0; p < petals; p += 1) {
			const a = p / petals * Math.PI * 2 + random() * .4;
			const px = x + Math.cos(a) * r * .72;
			const py = y + Math.sin(a) * r * .72;
			const g = ctx.createRadialGradient(px, py, r * .1, px, py, r * .9);
			g.addColorStop(0, rgba(colors.light, .95));
			g.addColorStop(1, rgba(colors.deep, .28));
			ctx.fillStyle = g;
			ctx.beginPath();
			ctx.ellipse(px, py, r * .62, r * .5, a, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.fillStyle = rgba(PALETTE.sparkle, .85);
		ctx.beginPath();
		ctx.arc(x, y, r * .22, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
}
function leafCluster(ctx, size, random) {
	const tints = [
		PALETTE.wine,
		PALETTE.bronze,
		PALETTE.plum
	];
	ctx.save();
	for (let i = 0; i < 5; i += 1) {
		const tint = tints[Math.floor(random() * tints.length)];
		const cx = size * (.28 + random() * .44);
		const cy = size * (.3 + i / 5 * .58);
		const r = size * (.1 + random() * .07);
		const angle = random() * Math.PI * 2;
		ctx.save();
		ctx.translate(cx, cy);
		ctx.rotate(angle);
		const g = ctx.createLinearGradient(-r, -r, r, r);
		g.addColorStop(0, rgba(tint, .85));
		g.addColorStop(1, rgba(tint, .25));
		ctx.fillStyle = g;
		ctx.beginPath();
		ctx.moveTo(0, r);
		ctx.bezierCurveTo(r * 1.1, r * .4, r * .8, -r * .7, 0, -r * .35);
		ctx.bezierCurveTo(-r * .8, -r * .7, -r * 1.1, r * .4, 0, r);
		ctx.fill();
		ctx.strokeStyle = rgba(PALETTE.plum, .4);
		ctx.lineWidth = size * .006;
		ctx.beginPath();
		ctx.moveTo(0, r);
		ctx.lineTo(0, -r * .3);
		ctx.stroke();
		ctx.restore();
	}
	ctx.restore();
}
function sparkle(ctx, size) {
	const c = size / 2;
	const core = size * .1;
	const halo = core * 3.2;
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	const g = ctx.createRadialGradient(c, c, 0, c, c, halo);
	g.addColorStop(0, rgba(PALETTE.sparkle, .95));
	g.addColorStop(Math.min(.99, core / halo), rgba(PALETTE.sparkle, .4));
	g.addColorStop(1, rgba(PALETTE.sparkle, 0));
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.arc(c, c, halo, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
var GROUPS = {
	lilac: {
		deep: PALETTE.violet,
		mid: PALETTE.lilac,
		light: PALETTE.lilacLight,
		stem: PALETTE.plum
	},
	violet: {
		deep: PALETTE.plum,
		mid: PALETTE.violet,
		light: PALETTE.lilac,
		stem: PALETTE.wine
	},
	pink: {
		deep: PALETTE.rose,
		mid: PALETTE.pink,
		light: PALETTE.pinkLight,
		stem: PALETTE.wine
	},
	peach: {
		deep: PALETTE.wine,
		mid: PALETTE.peach,
		light: PALETTE.peachLight,
		stem: PALETTE.bronze
	},
	mixed: {
		deep: PALETTE.violet,
		mid: PALETTE.lilac,
		light: PALETTE.pinkLight,
		stem: PALETTE.plum
	}
};
var CELL_BUILDERS = [
	(ctx, size, random, col) => col % 2 === 0 ? grapes(ctx, size, random) : spray(ctx, size, GROUPS.pink, random),
	(ctx, size, random) => spray(ctx, size, GROUPS.pink, random),
	(ctx, size, random, col) => raceme(ctx, size, GROUPS.lilac, random, { topWidth: col % 3 === 0 ? .5 : .42 }),
	(ctx, size, random, col) => col % 2 === 0 ? spray(ctx, size, GROUPS.pink, random) : raceme(ctx, size, GROUPS.violet, random, { topWidth: .4 }),
	(ctx, size, random, col) => col % 3 === 0 ? grapes(ctx, size, random) : col % 3 === 1 ? raceme(ctx, size, GROUPS.mixed, random, {
		topWidth: .46,
		length: .8
	}) : spray(ctx, size, GROUPS.mixed, random),
	(ctx, size, random, col) => col === 7 ? sparkle(ctx, size) : leafCluster(ctx, size, random),
	(ctx, size, random, col) => col % 2 === 0 ? spray(ctx, size, GROUPS.pink, random) : raceme(ctx, size, GROUPS.lilac, random, {
		topWidth: .5,
		length: .96
	})
];
function buildSpriteSheets() {
	const a = canvas(SHEET_W, SHEET_H);
	const actx = a.getContext("2d");
	actx.clearRect(0, 0, SHEET_W, SHEET_H);
	for (let row = 0; row < 7; row += 1) for (let col = 0; col < 8; col += 1) {
		const cell = canvas(CELL_W, CELL_H);
		const cctx = cell.getContext("2d");
		const random = rng(row * 977 + col * 131 + 17);
		CELL_BUILDERS[row](cctx, Math.min(CELL_W, CELL_H), random, col);
		actx.drawImage(cell, col * CELL_W, row * CELL_H, CELL_W, CELL_H);
	}
	const b = canvas(SHEET_W, SHEET_H);
	const bctx = b.getContext("2d");
	bctx.save();
	bctx.translate(SHEET_W, 0);
	bctx.scale(-1, 1);
	bctx.drawImage(a, 0, 0);
	bctx.restore();
	return {
		sheetA: a,
		sheetB: b
	};
}
var POOL_COLORS = [
	[
		216,
		176,
		88
	],
	[
		210,
		190,
		201
	],
	[
		152,
		190,
		190
	]
];
function buildTerrainMap(width = 100, height = 129) {
	const c = canvas(width, height);
	const ctx = c.getContext("2d");
	const image = ctx.createImageData(width, height);
	for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
		const nx = x / width * 6;
		const ny = y / height * 6;
		const field = fbm(nx, ny, 21);
		const lanes = fbm(nx * .55 + 4.2, ny * .55 - 2.1, 5);
		const across = x / width - .5;
		let pool = -1;
		if (lanes > .52 && Math.abs(across) < .4) pool = 1;
		else if (field > .6) pool = 0;
		else if (field < .36) pool = 2;
		const i = (y * width + x) * 4;
		const rgb = pool >= 0 ? POOL_COLORS[pool] : [
			12,
			12,
			12
		];
		image.data[i] = rgb[0];
		image.data[i + 1] = rgb[1];
		image.data[i + 2] = rgb[2];
		image.data[i + 3] = 255;
	}
	ctx.putImageData(image, 0, 0);
	return c;
}
function buildGodRays(width = 128, height = 512) {
	return [
		0,
		1,
		2
	].map((index) => {
		const c = canvas(width, height);
		const ctx = c.getContext("2d");
		const tilt = (rng(4021 + index * 77)() - .5) * width * .5;
		const core = width * (.16 + index * .06);
		ctx.globalCompositeOperation = "lighter";
		for (let pass = 0; pass < 3; pass += 1) {
			const g = ctx.createLinearGradient(0, 0, 0, height);
			g.addColorStop(0, rgba(PALETTE.sparkle, .5 - pass * .12));
			g.addColorStop(.55, rgba(PALETTE.lilacLight, .22 - pass * .05));
			g.addColorStop(1, "rgba(0,0,0,0)");
			ctx.fillStyle = g;
			ctx.beginPath();
			const half = core * (1 + pass * 1.5);
			ctx.moveTo(width / 2 - half * .35, 0);
			ctx.lineTo(width / 2 + half * .35, 0);
			ctx.lineTo(width / 2 + half + tilt, height);
			ctx.lineTo(width / 2 - half + tilt, height);
			ctx.closePath();
			ctx.fill();
		}
		return c;
	});
}
//#endregion
//#region src/canopy/engine.js
var DEPTH = 56;
var ENTRY_Z = 22;
var HALF_WIDTH = 15;
var HEIGHT = 9;
var CEILING_HANG = 6;
var FOG_NEAR = 10;
var FOG_FAR = 77;
var SCALE_TO_PIXELS = .86;
var VERT = `${`#define HEIGHT ${HEIGHT.toFixed(1)}
#define DEPTH ${DEPTH.toFixed(1)}
#define ENTRY_Z ${ENTRY_Z.toFixed(1)}
#define HALF_WIDTH ${HALF_WIDTH.toFixed(1)}
#define FOG_NEAR ${FOG_NEAR.toFixed(1)}
#define FOG_FAR ${FOG_FAR.toFixed(1)}
`}
// Pin both stages to mediump so shared uniforms/varyings have matching precision on
// every GL context (software GL lacks fragment highp).
// 两个阶段统一为 mediump，保证共享 uniform/varying 精度一致（软件 GL 不支持片元 highp）。
precision mediump float;
attribute vec3 aPos;
attribute vec3 aCell;
attribute vec3 aMisc;
attribute vec3 aDisp;
uniform mat4 uProj;
uniform mat4 uView;
uniform vec3 uCamPos;
uniform vec3 uMouseWorld;
uniform float uMouseActive;
uniform float uTime;
uniform float uFlowerBaseScale;
uniform float uLeavesBaseScale;
uniform float uFlowerBloomDistance;
uniform float uLeafGrowDistance;
uniform float uNegativeSpaceDeepness;
uniform float uViewportScale;
uniform float uGrow;
uniform float uDisperse;
uniform float uDisperseSize;
uniform float uDispersionAmount;
uniform vec4 uPalette[8];
varying vec2 vUv;
varying vec2 vSheet;
varying vec3 vTint;
varying float vTintAlpha;
varying float vLeaf;
varying vec3 vGlow;
varying float vFog;
varying float vGrowAnim;
varying float vDisperse;

void main() {
  vec3 p = aPos;
  float seed = aMisc.x;
  float tintIndex = aMisc.y;
  float isFlower = aMisc.z;
  float baseScale = mix(uLeavesBaseScale, uFlowerBaseScale, isFlower);

  // Negative space: a pocket of open dark stays around the camera lane so the
  // headline reads against emptiness instead of blossoms (§3.1, deepness .184).
  // 留白深度：相机通道附近保留空开的暗区，让标题背景保持暗与空。
  float lane = 1.0 - smoothstep(0.0, 6.0, abs(p.x - uCamPos.x));
  float pocket = 1.0 - smoothstep(0.0, 3.6, abs(p.y - uCamPos.y + 0.6));
  p.y -= uNegativeSpaceDeepness * HEIGHT * lane * pocket;

  vec4 mv = uView * vec4(p, 1.0);
  float dist = max(-mv.z, 0.001);

  // Points grow and bloom as the camera approaches, then settle as they pass, so no
  // giant billboard is dumped on the near plane (§3.1).
  // 花簇随相机接近而生长绽放，掠过后回落，避免近处出现巨大贴片。
  float grow = mix(
    1.0 - smoothstep(uLeafGrowDistance * 0.35, uLeafGrowDistance, dist),
    1.0 - smoothstep(uFlowerBloomDistance * 0.3, uFlowerBloomDistance, dist),
    isFlower
  );
  grow *= mix(0.45, 1.0, smoothstep(2.0, 11.0, dist));
  grow *= uGrow;

  // Sway. Flowers never spin, so wisteria always hangs straight down (§3.1).
  // 摆动：花朵不旋转，紫藤只轻微摇曳并保持垂直下垂。
  float growAnim = grow * (1.0 - uDisperse);
  vGrowAnim = aCell.z * growAnim
    + sin(seed * 6.2831 + uTime * (0.4 + seed * 0.5)) * 0.3 * growAnim;
  vDisperse = uDisperse;

  // Cursor push and glow: nearby points drift outward and brighten, carving a
  // glowing hole that follows the pointer (§3.2, strength .5, offset .32).
  // 光标推挤与增亮：附近花簇外推并增亮，形成跟随指针的发光空洞。
  vec3 toCursor = p - uMouseWorld;
  float reach = (1.0 - smoothstep(0.0, 6.0, length(toCursor))) * uMouseActive;
  p += normalize(toCursor + vec3(0.0001)) * reach * (0.5 + 0.32) * 2.4;
  vGlow = vec3(reach * isFlower);

  // Dispersal: every point flies to a scattered position and shrinks to an orb.
  // 爆散：每一点飞向散布位置并收缩为发光散斑。
  p += aDisp * uDisperse * uDispersionAmount;

  mv = uView * vec4(p, 1.0);
  gl_Position = uProj * mv;
  dist = max(-mv.z, 0.001);
  float pixel = baseScale * uViewportScale * mix(grow, uDisperseSize, uDisperse) / dist;
  gl_PointSize = clamp(pixel, 1.0, 520.0);

  vUv = aCell.xy;
  vSheet = vec2(seed, tintIndex);
  // Tints are resolved here (dynamic uniform indexing is only guaranteed in the
  // vertex stage). Leaves and floor take foliage colours, never green.
  // 配色在顶点阶段解析（片元阶段动态索引 uniform 数组不保证被支持）。
  int index = int(clamp(tintIndex, 0.0, 7.0));
  vec4 tint = uPalette[0];
  for (int i = 0; i < 8; i += 1) {
    if (i == index) tint = uPalette[i];
  }
  vTint = tint.rgb;
  vTintAlpha = tint.a;
  vLeaf = step(2.999, tintIndex) * (1.0 - step(5.999, tintIndex));
  vFog = 1.0 - smoothstep(FOG_NEAR, FOG_FAR, dist);
}
`;
var FRAG = `
precision mediump float;
#define CELL_W 0.125
#define CELL_H 0.1425641

uniform sampler2D uSheetA;
uniform sampler2D uSheetB;
uniform float uSpriteSheetMix;
uniform float uSigmoidSteepness;
uniform float uBrightnessOnTouch;
uniform float uFlip;
uniform float uTime;
varying vec2 vUv;
varying vec2 vSheet;
varying vec3 vTint;
varying float vTintAlpha;
varying float vLeaf;
varying vec3 vGlow;
varying float vFog;
varying float vGrowAnim;
varying float vDisperse;

vec4 sampleSheet(sampler2D sheet, vec2 uv, float row, float column) {
  vec2 origin = vec2(column * CELL_W, row * CELL_H);
  return texture2D(sheet, origin + clamp(uv, 0.0, 1.0) * vec2(CELL_W, CELL_H));
}

void main() {
  vec2 local = gl_PointCoord - 0.5;
  local.y *= uFlip;
  float s = sin(vGrowAnim);
  float c = cos(vGrowAnim);
  vec2 rotated = vec2(c * local.x - s * local.y, s * local.x + c * local.y) + 0.5;
  if (rotated.x < 0.0 || rotated.x > 1.0 || rotated.y < 0.0 || rotated.y > 1.0) discard;

  float seed = vSheet.x;
  float tintIndex = vSheet.y;
  float row = floor(vUv.x);
  float column = floor(vUv.y);
  vec4 a = sampleSheet(uSheetA, rotated, row, column);
  vec4 b = sampleSheet(uSheetB, rotated, row, column);
  // Sheet B is A mirrored; a sigmoid over the point seed mixes the two (§3.1).
  // B 图为 A 的水平镜像，按点种子经 sigmoid 混合选取。
  float pick = 1.0 / (1.0 + exp(-uSigmoidSteepness * (seed - uSpriteSheetMix)));
  vec4 sprite = mix(a, b, pick);
  if (sprite.a < 0.012) discard;

  vec3 rgb = sprite.rgb * vTint;
  float alpha = sprite.a * vTintAlpha;
  // Foliage colour = tint x (0.35 + 1.1 x luminance) (§3.1 row 5).
  // 叶片颜色 = 色相 x (0.35 + 1.1 x 亮度)。
  if (vLeaf > 0.5) {
    float luma = dot(sprite.rgb, vec3(0.299, 0.587, 0.114));
    rgb = sprite.rgb * vTint * (0.35 + 1.1 * luma);
  }
  // Warm lilac sheen rising with height, instead of the original turquoise.
  // 叠加暖李紫光泽，替代原版的青色调。
  rgb *= mix(vec3(1.0), vec3(0.92, 0.78, 0.98) * 1.5, 0.18);
  // Flowers near the cursor brighten.
  // 光标附近的花增亮。
  rgb *= 1.0 + uBrightnessOnTouch * vGlow.x * 10.0;
  rgb *= vFog;

  // Dispersed points collapse into glowing bokeh orbs; leaves fade away.
  // 爆散时点收缩为发光散斑，叶片淡出。
  if (vDisperse > 0.001) {
    float d = length(local) * 2.0;
    float orb = pow(max(0.0, 1.0 - d), 2.4);
    vec3 orbColor = mix(rgb, vec3(1.0, 0.78, 0.55), 0.42) * orb * 2.0;
    rgb = mix(rgb, orbColor, vDisperse);
    alpha = mix(alpha, orb * (1.0 - vLeaf * 0.9), vDisperse);
  }
  gl_FragColor = vec4(rgb * alpha, alpha);
}
`;
var POINT_VERT = `
precision mediump float;
attribute vec3 aPos;
attribute vec2 aMisc;
uniform mat4 uProj;
uniform mat4 uView;
uniform float uTime;
uniform float uDustSize;
uniform float uViewportScale;
varying vec2 vSeed;
varying float vFade;
void main() {
  vec3 p = aPos;
  p.y += sin(uTime * 0.11 + aMisc.y * 6.2831) * 1.4;
  p.x += cos(uTime * 0.08 + aMisc.x * 6.2831) * 1.8;
  vec4 mv = uView * vec4(p, 1.0);
  gl_Position = uProj * mv;
  float dist = max(-mv.z, 0.001);
  gl_PointSize = clamp(uDustSize * uViewportScale / dist, 1.0, 140.0);
  vSeed = aMisc;
  vFade = (1.0 - smoothstep(14.0, 66.0, dist)) * (0.35 + 0.65 * aMisc.x);
}
`;
var DUST_FRAG = `
precision mediump float;
uniform sampler2D uDust;
uniform float uMaxAlpha;
uniform float uFadeSpeed;
uniform float uTime;
varying vec2 vSeed;
varying float vFade;
void main() {
  vec4 tex = texture2D(uDust, vec2(0.5, 0.5));
  float pulse = 0.55 + 0.45 * sin(uTime * uFadeSpeed + vSeed.y * 6.2831);
  gl_FragColor = vec4(tex.rgb, tex.a * vFade * pulse * uMaxAlpha);
}
`;
var RAY_VERT = `
precision mediump float;
attribute vec2 aPosition;
uniform float uOffset;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  vUv.x += uOffset;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;
var RAY_FRAG = `
precision mediump float;
uniform sampler2D uTexture;
uniform float uAlpha;
varying vec2 vUv;
void main() {
  vec4 tex = texture2D(uTexture, vec2(vUv.x, vUv.y));
  gl_FragColor = vec4(tex.rgb, tex.a * uAlpha);
}
`;
var FULL_VERT = `
precision mediump float;
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;
var BLUR_FRAG = `
precision mediump float;
uniform sampler2D uTexture;
uniform vec2 uDirection;
uniform float uThreshold;
varying vec2 vUv;
void main() {
  vec4 sum = vec4(0.0);
  for (int i = -2; i <= 2; i += 1) {
    vec4 tex = texture2D(uTexture, vUv + uDirection * float(i));
    sum += tex * clamp(dot(tex.rgb, vec3(0.299, 0.587, 0.114)) - uThreshold, 0.0, 1.0);
  }
  gl_FragColor = sum / 5.0;
}
`;
var COMPOSITE_FRAG = `
precision mediump float;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomStrength;
uniform float uSplit;
uniform float uVignetteShrink;
uniform float uGrain;
uniform float uTime;
varying vec2 vUv;
void main() {
  vec2 centred = vUv - 0.5;
  float radius = length(centred) * 1.42;
  // Chromatic split pass: red and blue drift outward with scroll and width (§3.1).
  // 色差分离：红蓝通道按强度与滚动速度向外/向内偏移。
  // The reference confines the split to the outer halo, so the canopy stays sharp.
  // 参考稿的色差只作用于画面外圈，花冠本体保持清晰。
  float ab = smoothstep(0.42, 1.1, radius);
  vec2 offset = normalize(centred + vec2(1e-5)) * ab * uSplit * 0.0075;
  vec3 scene;
  scene.r = texture2D(uScene, vUv + offset).r;
  scene.g = texture2D(uScene, vUv).g;
  scene.b = texture2D(uScene, vUv - offset).b;
  // The scene is the full-resolution buffer; the quarter-res bright pass is added on top.
  // 场景为全分辨率缓冲，叠加其上的才是 1/4 分辨率亮部。
  scene += texture2D(uBloom, vUv).rgb * uBloomStrength;
  // Vignette that shrinks with scroll speed (§3.1).
  // 暗角随滚动速度收缩。
  float inner = 0.32 - uVignetteShrink * 0.16;
  float outer = 1.02 - uVignetteShrink * 0.28;
  scene *= 1.0 - smoothstep(inner, outer, radius) * 0.8;
  float grain = fract(sin(dot(vUv * 91.7 + uTime, vec2(12.9898, 78.233))) * 43758.5453);
  scene += (grain - 0.5) * uGrain;
  gl_FragColor = vec4(clamp(scene, 0.0, 1.0), 1.0);
}
`;
function compile(gl, type, source) {
	const shader = gl.createShader(type);
	gl.shaderSource(shader, source);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
		const log = gl.getShaderInfoLog(shader) || "unknown";
		gl.deleteShader(shader);
		throw new Error(`Shader compile failed: ${log}`);
	}
	return shader;
}
function makeProgram(gl, vert, frag) {
	const handle = gl.createProgram();
	const v = compile(gl, gl.VERTEX_SHADER, vert);
	const f = compile(gl, gl.FRAGMENT_SHADER, frag);
	gl.attachShader(handle, v);
	gl.attachShader(handle, f);
	gl.linkProgram(handle);
	gl.deleteShader(v);
	gl.deleteShader(f);
	if (!gl.getProgramParameter(handle, gl.LINK_STATUS)) throw new Error(`Program link failed: ${gl.getProgramInfoLog(handle)}`);
	const uniforms = {};
	const count = gl.getProgramParameter(handle, gl.ACTIVE_UNIFORMS);
	for (let i = 0; i < count; i += 1) {
		const name = gl.getActiveUniform(handle, i).name.replace(/\[0\]$/, "");
		uniforms[name] = gl.getUniformLocation(handle, name);
	}
	const attributes = {};
	const attributeCount = gl.getProgramParameter(handle, gl.ACTIVE_ATTRIBUTES);
	for (let i = 0; i < attributeCount; i += 1) {
		const name = gl.getActiveAttrib(handle, i).name;
		attributes[name] = gl.getAttribLocation(handle, name);
	}
	return {
		handle,
		uniforms,
		attributes
	};
}
function imageTexture(gl, source) {
	const tex = gl.createTexture();
	gl.bindTexture(gl.TEXTURE_2D, tex);
	gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
	gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
	gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
	return tex;
}
function radialCanvas(size, stops) {
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d");
	const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
	for (const [at, colour] of stops) gradient.addColorStop(at, colour);
	ctx.fillStyle = gradient;
	ctx.fillRect(0, 0, size, size);
	return canvas;
}
function createTarget(gl, width, height, depth) {
	const tex = gl.createTexture();
	gl.bindTexture(gl.TEXTURE_2D, tex);
	gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
	const framebuffer = gl.createFramebuffer();
	gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
	gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
	let renderbuffer = null;
	if (depth) {
		renderbuffer = gl.createRenderbuffer();
		gl.bindRenderbuffer(gl.RENDERBUFFER, renderbuffer);
		gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, width, height);
		gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, renderbuffer);
	}
	gl.bindFramebuffer(gl.FRAMEBUFFER, null);
	return {
		tex,
		framebuffer,
		renderbuffer,
		width,
		height
	};
}
function disposeTarget(gl, target) {
	if (!target) return;
	gl.deleteTexture(target.tex);
	gl.deleteFramebuffer(target.framebuffer);
	if (target.renderbuffer) gl.deleteRenderbuffer(target.renderbuffer);
}
function perspective(out, fovDegrees, aspect, near, far) {
	const f = 1 / Math.tan(fovDegrees * Math.PI / 360);
	out.fill(0);
	out[0] = f / aspect;
	out[5] = f;
	out[10] = (far + near) / (near - far);
	out[11] = -1;
	out[14] = 2 * far * near / (near - far);
	return out;
}
function lookAt(out, eye, target, up) {
	let zx = eye[0] - target[0];
	let zy = eye[1] - target[1];
	let zz = eye[2] - target[2];
	let length = Math.hypot(zx, zy, zz) || 1;
	zx /= length;
	zy /= length;
	zz /= length;
	let xx = up[1] * zz - up[2] * zy;
	let xy = up[2] * zx - up[0] * zz;
	let xz = up[0] * zy - up[1] * zx;
	length = Math.hypot(xx, xy, xz) || 1;
	xx /= length;
	xy /= length;
	xz /= length;
	const yx = zy * xz - zz * xy;
	const yy = zz * xx - zx * xz;
	const yz = zx * xy - zy * xx;
	out[0] = xx;
	out[1] = yx;
	out[2] = zx;
	out[3] = 0;
	out[4] = xy;
	out[5] = yy;
	out[6] = zy;
	out[7] = 0;
	out[8] = xz;
	out[9] = yz;
	out[10] = zz;
	out[11] = 0;
	out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
	out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
	out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
	out[15] = 1;
	return out;
}
var POOL_ROWS = [
	[0, 1],
	[2, 2],
	[3, 4]
];
var LEAF_ROW = 5;
var FLOOR_ROW = 6;
var TINTS = [
	[PALETTE.magenta, 1],
	[PALETTE.goldHot, 1],
	[PALETTE.pinkLight, .98],
	[PALETTE.wine, .8],
	[PALETTE.bronze, .75],
	[PALETTE.plum, .8],
	[PALETTE.sparkle, .95],
	[PALETTE.lilacLight, .95]
];
PALETTE.wine, PALETTE.bronze, PALETTE.plum;
function buildCloud(mapCanvas, target) {
	const ctx = mapCanvas.getContext("2d", { willReadFrequently: true });
	const { width, height } = mapCanvas;
	const data = ctx.getImageData(0, 0, width, height).data;
	const random = rng(20261222);
	const pos = new Float32Array(target * 3);
	const cell = new Float32Array(target * 3);
	const misc = new Float32Array(target * 3);
	const disp = new Float32Array(target * 3);
	let count = 0;
	let guard = 0;
	while (count < target && guard < target * 40) {
		guard += 1;
		const tx = Math.min(width - 1, Math.floor(random() * width));
		const ty = Math.min(height - 1, Math.floor(random() * height));
		const i = (ty * width + tx) * 4;
		let pool = -1;
		for (let p = 0; p < POOL_COLORS.length; p += 1) {
			const [r, g, b] = POOL_COLORS[p];
			if (Math.abs(data[i] - r) < 28 && Math.abs(data[i + 1] - g) < 28 && Math.abs(data[i + 2] - b) < 28) pool = p;
		}
		const u = tx / width * 2 - 1;
		const forward = ty / height * DEPTH;
		const lane = pathX(forward);
		const lateral = lane + u * HALF_WIDTH;
		const depth = -(ENTRY_Z + forward);
		let tint;
		let rowLow;
		let rowHigh;
		let isFlower;
		if (pool >= 0) {
			tint = pool;
			[rowLow, rowHigh] = POOL_ROWS[pool];
			isFlower = 1;
		} else if (random() < .4) {
			tint = 3 + Math.floor(random() * 3);
			rowLow = LEAF_ROW;
			rowHigh = LEAF_ROW;
			isFlower = 0;
		} else {
			tint = 7;
			rowLow = FLOOR_ROW;
			rowHigh = FLOOR_ROW;
			isFlower = 1;
		}
		const seed = random();
		const floor = floorY(u, forward) * HEIGHT;
		let y;
		if (pool >= 0) y = floor + random() * 2.4;
		else if (tint < 6) y = floor + .4 + random() * 1.5;
		else y = floor - random() * CEILING_HANG;
		const laneGap = Math.abs(lateral - lane);
		const heightGap = Math.abs(y + .8);
		if (laneGap < 2.6 && heightGap < 3.4) {
			const crowding = (1 - laneGap / 2.6) * (1 - heightGap / 3.4);
			if (random() < crowding * .3) continue;
		}
		const p3 = count * 3;
		pos[p3] = lateral + (random() - .5) * .5;
		pos[p3 + 1] = y + (random() - .5) * .3;
		pos[p3 + 2] = depth + (random() - .5) * .6;
		const column = Math.min(7, Math.floor((pool >= 0 ? random() : seed) * 8));
		cell[p3] = rowLow === rowHigh ? rowLow : rowLow + Math.floor(random() * (rowHigh - rowLow + 1));
		cell[p3 + 1] = column;
		cell[p3 + 2] = isFlower ? 0 : (seed * 2 - 1) * Math.PI * 2;
		misc[p3] = seed;
		misc[p3 + 1] = tint;
		misc[p3 + 2] = isFlower;
		const jitter = () => (random() * 2 - 1) ** 3;
		disp[p3] = jitter() * HALF_WIDTH * 1.2;
		disp[p3 + 1] = jitter() * HEIGHT * 1.6;
		disp[p3 + 2] = jitter() * 6;
		count += 1;
	}
	return {
		count,
		pos: pos.subarray(0, count * 3),
		cell: cell.subarray(0, count * 3),
		misc: misc.subarray(0, count * 3),
		disp: disp.subarray(0, count * 3)
	};
}
function buildDust(count) {
	const random = rng(90210);
	const pos = new Float32Array(count * 3);
	const misc = new Float32Array(count * 2);
	for (let i = 0; i < count; i += 1) {
		pos[i * 3] = (random() * 2 - 1) * HALF_WIDTH * 1.15;
		pos[i * 3 + 1] = -2 + random() * 12;
		pos[i * 3 + 2] = -(ENTRY_Z + random() * DEPTH);
		misc[i * 2] = random();
		misc[i * 2 + 1] = random();
	}
	return {
		count,
		pos,
		misc
	};
}
var packVector4 = (values) => {
	const out = new Float32Array(values.length * 4);
	values.forEach(([value, alpha], index) => {
		const n = parseInt(value.slice(1), 16);
		out[index * 4] = (n >> 16 & 255) / 255;
		out[index * 4 + 1] = (n >> 8 & 255) / 255;
		out[index * 4 + 2] = (n & 255) / 255;
		out[index * 4 + 3] = alpha;
	});
	return out;
};
function createEngine({ container, sheetA, sheetB, terrain, rayCanvases, reducedMotion = false, scrollMode = "wheel", onReady, onIntroShown }) {
	const pageMode = scrollMode === "page";
	const canvasElement = document.createElement("canvas");
	container.appendChild(canvasElement);
	const contextAttributes = {
		alpha: false,
		antialias: false,
		depth: true,
		premultipliedAlpha: false,
		powerPreference: "high-performance"
	};
	const gl = canvasElement.getContext("webgl2", contextAttributes) || canvasElement.getContext("webgl", contextAttributes);
	if (!gl) return {
		ok: false,
		reason: "webgl-unavailable"
	};
	let listeners = [];
	let engine = null;
	try {
		const cloudProgram = makeProgram(gl, VERT, FRAG);
		const dustProgram = makeProgram(gl, POINT_VERT, DUST_FRAG);
		const rayProgram = makeProgram(gl, RAY_VERT, RAY_FRAG);
		const blurProgram = makeProgram(gl, FULL_VERT, BLUR_FRAG);
		const compositeProgram = makeProgram(gl, FULL_VERT, COMPOSITE_FRAG);
		const sheetATex = imageTexture(gl, sheetA);
		const sheetBTex = imageTexture(gl, sheetB);
		const dustTex = imageTexture(gl, radialCanvas(96, [
			[0, "rgba(255,196,140,0.95)"],
			[.34, "rgba(255,194,222,0.3)"],
			[1, "rgba(0,0,0,0)"]
		]));
		const rayTexes = rayCanvases.map((source) => imageTexture(gl, source));
		const cloud = buildCloud(terrain, reducedMotion ? 9e3 : 62e3);
		const dust = buildDust(reducedMotion ? 260 : 900);
		const buffers = {};
		const bindData = (name, data) => {
			const buffer = gl.createBuffer();
			gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
			gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
			buffers[name] = buffer;
		};
		bindData("pos", cloud.pos);
		bindData("cell", cloud.cell);
		bindData("misc", cloud.misc);
		bindData("disp", cloud.disp);
		bindData("dustPos", dust.pos);
		bindData("dustMisc", dust.misc);
		bindData("quad", new Float32Array([
			-1,
			-1,
			1,
			-1,
			-1,
			1,
			1,
			1
		]));
		const paletteUniform = packVector4(TINTS);
		const proj = new Float32Array(16);
		const viewMatrix = new Float32Array(16);
		let sceneTarget = null;
		let blurA = null;
		let blurB = null;
		let width = 2;
		let height = 2;
		let split = .3;
		const state = {
			time: 0,
			last: 0,
			running: false,
			intro: 0,
			introShown: false,
			scrollRaw: 0,
			scrollRange: 1,
			steps: 1,
			easedProgress: 0,
			velocity: 0,
			driftEase: pageMode ? 0 : 1,
			autoScroll: pageMode ? 0 : 1,
			mouse: {
				x: .5,
				y: .5,
				animX: .5,
				animY: .5,
				active: 0,
				wanted: 0
			},
			world: [
				0,
				0,
				0
			],
			disperse: 0,
			disperseTarget: 0,
			gust: 0,
			camera: [
				0,
				0,
				0
			]
		};
		function resize() {
			const dpr = Math.min(window.devicePixelRatio || 1, reducedMotion ? 1.5 : 1.75);
			width = Math.max(2, Math.round(window.innerWidth * dpr));
			height = Math.max(2, Math.round(window.innerHeight * dpr));
			canvasElement.width = width;
			canvasElement.height = height;
			disposeTarget(gl, sceneTarget);
			disposeTarget(gl, blurA);
			disposeTarget(gl, blurB);
			sceneTarget = createTarget(gl, width, height, true);
			const bw = Math.max(2, Math.round(width / 4));
			const bh = Math.max(2, Math.round(height / 4));
			blurA = createTarget(gl, bw, bh, false);
			blurB = createTarget(gl, bw, bh, false);
			if (pageMode) {
				state.scrollRange = 1e3;
				state.steps = 1;
			} else {
				state.scrollRange = Math.min(15 * Math.max(window.innerWidth, window.innerHeight), 2e4);
				state.steps = clamp(state.scrollRange / 1200, 1, 20);
			}
			split = .18 + .16 * clamp((window.innerWidth - 768) / 672, 0, 1);
		}
		const on = (target, type, handler, options) => {
			target.addEventListener(type, handler, options);
			listeners.push([
				target,
				type,
				handler,
				options
			]);
		};
		function attribute(program, name, buffer, size) {
			const location = program.attributes[name];
			if (location === void 0 || location < 0) return;
			gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
			gl.enableVertexAttribArray(location);
			gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
		}
		function disableAttributes(program) {
			Object.values(program.attributes).forEach((location) => {
				if (location >= 0) gl.disableVertexAttribArray(location);
			});
		}
		function fullscreen(program) {
			gl.bindBuffer(gl.ARRAY_BUFFER, buffers.quad);
			const location = program.attributes.aPosition;
			gl.enableVertexAttribArray(location);
			gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		}
		function advanceScroll(delta) {
			state.scrollRaw = (state.scrollRaw + delta) % state.scrollRange;
			if (state.scrollRaw < 0) state.scrollRaw += state.scrollRange;
		}
		function update(dt) {
			state.driftEase = lerp(state.driftEase, state.autoScroll, clamp(dt * 2.5, 0, 1));
			if (!reducedMotion) advanceScroll(-(-5 * state.driftEase * clamp(dt * 1e3 / 16.67, 0, 10) / state.steps));
			const target = state.scrollRaw / state.scrollRange;
			const previous = state.easedProgress;
			state.easedProgress = lerp(state.easedProgress, target, clamp(.15 * dt * 60, 0, 1));
			if (state.easedProgress < .1 && previous > .9) state.easedProgress = previous - (1 - state.easedProgress);
			let diff = state.easedProgress - previous;
			state.velocity = lerp(state.velocity, Math.abs(diff) * 60, clamp(dt * 8, 0, 1));
			if (state.velocity > 10) state.velocity = 10;
			state.disperse = lerp(state.disperse, state.disperseTarget, clamp(dt * (state.disperseTarget > state.disperse ? 2.5 : 3), 0, 1));
			state.gust = lerp(state.gust, state.disperseTarget, clamp(dt * 2.5, 0, 1));
			state.mouse.animX = lerp(state.mouse.animX, state.mouse.x, clamp(dt * 6, 0, 1));
			state.mouse.animY = lerp(state.mouse.animY, state.mouse.y, clamp(dt * 6, 0, 1));
			state.mouse.active = lerp(state.mouse.active, state.mouse.wanted, clamp(dt * 4, 0, 1));
			if (state.intro < 1) {
				state.intro = clamp(state.intro + dt * .45, 0, 1);
				if (state.intro > .35 && !state.introShown) {
					state.introShown = true;
					onIntroShown?.();
				}
			}
		}
		function render() {
			const breath = reducedMotion ? 0 : Math.sin(state.time * .19) * .5 + Math.sin(state.time * .071) * .3;
			const introLift = lerp(-2.6, 0, smoothstep(clamp(state.intro / .7, 0, 1)));
			const forward = 8 + state.easedProgress * (DEPTH - 16);
			const z = -(ENTRY_Z + forward);
			const laneX = pathX(forward);
			const laneY = pathY(forward) * HEIGHT * .9 + .9 + breath * .1;
			const eye = [
				laneX,
				laneY,
				z
			];
			const target = [
				laneX * .6,
				laneY - .5 - introLift * .08 - breath * .04,
				z - 14
			];
			state.camera = eye;
			const aspect = width / height;
			const fov = 27 * 1.2 * (1 + state.disperse * 1.2);
			perspective(proj, fov, aspect, 1, 120);
			lookAt(viewMatrix, eye, target, [
				0,
				1,
				0
			]);
			const planeDistance = 16;
			const halfHeight = Math.tan(fov * Math.PI / 360) * planeDistance;
			const halfWidth = halfHeight * aspect;
			state.world = [
				laneX + (state.mouse.animX - .5) * 2 * halfWidth,
				laneY + (.5 - state.mouse.animY) * 2 * halfHeight,
				z + planeDistance
			];
			gl.bindFramebuffer(gl.FRAMEBUFFER, sceneTarget.framebuffer);
			gl.viewport(0, 0, width, height);
			gl.clearColor(.012, .012, .018, 1);
			gl.enable(gl.DEPTH_TEST);
			gl.depthMask(true);
			gl.disable(gl.BLEND);
			gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
			gl.enable(gl.BLEND);
			gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
			gl.depthMask(false);
			let u = cloudProgram.uniforms;
			gl.useProgram(cloudProgram.handle);
			gl.uniformMatrix4fv(u.uProj, false, proj);
			gl.uniformMatrix4fv(u.uView, false, viewMatrix);
			gl.uniform3fv(u.uCamPos, eye);
			gl.uniform3fv(u.uMouseWorld, state.world);
			gl.uniform1f(u.uMouseActive, state.mouse.active);
			gl.uniform1f(u.uTime, state.time);
			gl.uniform1f(u.uFlowerBaseScale, 3853);
			gl.uniform1f(u.uLeavesBaseScale, 2500);
			gl.uniform1f(u.uFlowerBloomDistance, 24);
			gl.uniform1f(u.uLeafGrowDistance, 55);
			gl.uniform1f(u.uNegativeSpaceDeepness, .184);
			gl.uniform1f(u.uViewportScale, SCALE_TO_PIXELS * (height / 900));
			gl.uniform1f(u.uGrow, smoothstep(state.intro));
			gl.uniform1f(u.uDisperse, smoothstep(state.disperse));
			gl.uniform1f(u.uDisperseSize, .4);
			gl.uniform1f(u.uDispersionAmount, 1.334);
			gl.uniform1f(u.uSpriteSheetMix, .5);
			gl.uniform1f(u.uSigmoidSteepness, 15);
			gl.uniform1f(u.uBrightnessOnTouch, .5);
			gl.uniform1f(u.uFlip, -1);
			gl.uniform4fv(u.uPalette, paletteUniform);
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, sheetATex);
			gl.uniform1i(u.uSheetA, 0);
			gl.activeTexture(gl.TEXTURE1);
			gl.bindTexture(gl.TEXTURE_2D, sheetBTex);
			gl.uniform1i(u.uSheetB, 1);
			attribute(cloudProgram, "aPos", buffers.pos, 3);
			attribute(cloudProgram, "aCell", buffers.cell, 3);
			attribute(cloudProgram, "aMisc", buffers.misc, 3);
			attribute(cloudProgram, "aDisp", buffers.disp, 3);
			gl.drawArrays(gl.POINTS, 0, cloud.count);
			disableAttributes(cloudProgram);
			gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
			u = dustProgram.uniforms;
			gl.useProgram(dustProgram.handle);
			gl.uniformMatrix4fv(u.uProj, false, proj);
			gl.uniformMatrix4fv(u.uView, false, viewMatrix);
			gl.uniform1f(u.uTime, state.time);
			gl.uniform1f(u.uDustSize, 72);
			gl.uniform1f(u.uViewportScale, height / 900);
			gl.uniform1f(u.uMaxAlpha, .05);
			gl.uniform1f(u.uFadeSpeed, 1.3);
			gl.activeTexture(gl.TEXTURE2);
			gl.bindTexture(gl.TEXTURE_2D, dustTex);
			gl.uniform1i(u.uDust, 2);
			attribute(dustProgram, "aPos", buffers.dustPos, 3);
			attribute(dustProgram, "aMisc", buffers.dustMisc, 2);
			gl.drawArrays(gl.POINTS, 0, dust.count);
			disableAttributes(dustProgram);
			gl.disable(gl.DEPTH_TEST);
			u = rayProgram.uniforms;
			gl.useProgram(rayProgram.handle);
			gl.activeTexture(gl.TEXTURE5);
			gl.uniform1i(u.uTexture, 5);
			for (let i = 0; i < rayTexes.length; i += 1) {
				gl.bindTexture(gl.TEXTURE_2D, rayTexes[i]);
				gl.uniform1f(u.uAlpha, (.16 - i * .04) * (1 - state.disperse * .5));
				gl.uniform1f(u.uOffset, Math.sin(state.time * .05 + i) * .06 + state.easedProgress * .2);
				fullscreen(rayProgram);
			}
			disableAttributes(rayProgram);
			gl.disable(gl.BLEND);
			gl.bindFramebuffer(gl.FRAMEBUFFER, blurA.framebuffer);
			gl.viewport(0, 0, blurA.width, blurA.height);
			u = blurProgram.uniforms;
			gl.useProgram(blurProgram.handle);
			gl.activeTexture(gl.TEXTURE6);
			gl.bindTexture(gl.TEXTURE_2D, sceneTarget.tex);
			gl.uniform1i(u.uTexture, 6);
			gl.uniform1f(u.uThreshold, .26);
			gl.uniform2f(u.uDirection, 1.4 / blurA.width, 0);
			fullscreen(blurProgram);
			gl.bindFramebuffer(gl.FRAMEBUFFER, blurB.framebuffer);
			gl.bindTexture(gl.TEXTURE_2D, blurA.tex);
			gl.uniform2f(u.uDirection, 0, 1.4 / blurA.height);
			fullscreen(blurProgram);
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.viewport(0, 0, width, height);
			u = compositeProgram.uniforms;
			gl.useProgram(compositeProgram.handle);
			gl.activeTexture(gl.TEXTURE6);
			gl.bindTexture(gl.TEXTURE_2D, sceneTarget.tex);
			gl.uniform1i(u.uScene, 6);
			gl.activeTexture(gl.TEXTURE7);
			gl.bindTexture(gl.TEXTURE_2D, blurB.tex);
			gl.uniform1i(u.uBloom, 7);
			gl.uniform1f(u.uBloomStrength, .85);
			gl.uniform1f(u.uSplit, split * (1 + clamp(state.velocity, 0, 1) * .6));
			gl.uniform1f(u.uVignetteShrink, clamp(state.velocity, 0, 1) * .5);
			gl.uniform1f(u.uGrain, .012);
			gl.uniform1f(u.uTime, state.time);
			fullscreen(compositeProgram);
			disableAttributes(compositeProgram);
			gl.depthMask(true);
		}
		function frame(now) {
			if (!state.running) return;
			const dt = clamp((now - (state.last || now)) / 1e3, 0, .05);
			state.last = now;
			state.time += dt;
			update(dt);
			render();
			requestAnimationFrame(frame);
		}
		const onPointerMove = (event) => {
			state.mouse.x = event.clientX / window.innerWidth;
			state.mouse.y = 1 - (event.clientY - window.scrollY) / window.innerHeight;
			if (event.pointerType !== "touch") state.mouse.wanted = 1;
		};
		const onPointerOut = () => {
			state.mouse.wanted = 0;
		};
		const onWheel = (event) => {
			if (pageMode) return;
			event.preventDefault();
			advanceScroll(event.deltaY);
		};
		let touchY = null;
		const onTouchStart = (event) => {
			if (event.touches.length === 1) touchY = event.touches[0].clientY;
		};
		const onTouchMove = (event) => {
			if (event.touches.length !== 1 || touchY === null) return;
			event.preventDefault();
			const y = event.touches[0].clientY;
			advanceScroll((touchY - y) * 20);
			touchY = y;
			state.mouse.x = event.touches[0].clientX / window.innerWidth;
			state.mouse.y = 1 - event.touches[0].clientY / window.innerHeight;
		};
		const onTouchEnd = () => {
			touchY = null;
		};
		const onKeyDown = (event) => {
			if (pageMode) return;
			if (event.key === "ArrowDown" || event.key === "PageDown") advanceScroll(120);
			else if (event.key === "ArrowUp" || event.key === "PageUp") advanceScroll(-120);
			else return;
			event.preventDefault();
		};
		let disposed = false;
		let paused = false;
		const syncPageScroll = () => {
			if (!pageMode) return;
			const span = Math.max(480, window.innerHeight * 1.5);
			state.scrollRaw = clamp(window.scrollY / span, 0, .96) * state.scrollRange;
		};
		const onScrollState = () => {
			const rect = canvasElement.getBoundingClientRect();
			const shouldPause = document.hidden || rect.bottom <= 0 || rect.top >= window.innerHeight;
			if (shouldPause === paused || disposed) return;
			paused = shouldPause;
			if (paused) state.running = false;
			else {
				state.running = true;
				requestAnimationFrame((stamp) => {
					state.last = stamp;
					frame(stamp);
				});
			}
		};
		resize();
		syncPageScroll();
		on(window, "resize", resize);
		on(window, "scroll", () => {
			syncPageScroll();
			onScrollState();
		}, { passive: true });
		on(document, "visibilitychange", onScrollState);
		on(window, "pointermove", onPointerMove, { passive: true });
		on(window, "pointerout", onPointerOut, { passive: true });
		on(window, "wheel", onWheel, { passive: false });
		on(window, "touchstart", onTouchStart, { passive: true });
		on(window, "touchmove", onTouchMove, { passive: false });
		on(window, "touchend", onTouchEnd, { passive: true });
		on(window, "keydown", onKeyDown);
		state.running = true;
		requestAnimationFrame((stamp) => {
			state.last = stamp;
			onReady?.();
			frame(stamp);
		});
		engine = {
			ok: true,
			points: cloud.count,
			get disperse() {
				return state.disperse;
			},
			get gust() {
				return state.gust;
			},
			setHover(active) {
				state.disperseTarget = active ? 1 : 0;
				if (!pageMode) state.autoScroll = active ? 0 : 1;
			},
			dispose() {
				disposed = true;
				state.running = false;
				listeners.forEach(([target, type, handler, options]) => target.removeEventListener(type, handler, options));
				listeners = [];
				disposeTarget(gl, sceneTarget);
				disposeTarget(gl, blurA);
				disposeTarget(gl, blurB);
				gl.getExtension("WEBGL_lose_context")?.loseContext();
				canvasElement.remove();
			}
		};
	} catch (error) {
		console.warn("[lilac-arbor] WebGL engine failed, using the painted fallback", error);
		listeners.forEach(([target, type, handler, options]) => target.removeEventListener(type, handler, options));
		canvasElement.remove();
		return {
			ok: false,
			reason: String(error && error.message || error)
		};
	}
	return engine;
}
//#endregion
//#region src/canopy/petals.js
var SPRITE = 64;
var BLURS = [
	0,
	1.5,
	4,
	8
];
function petalPath(ctx, s) {
	ctx.beginPath();
	ctx.moveTo(.04 * s, -.44 * s);
	ctx.bezierCurveTo(.36 * s, -.3 * s, .34 * s, .28 * s, 0, .47 * s);
	ctx.bezierCurveTo(-.34 * s, .28 * s, -.36 * s, -.3 * s, -.04 * s, -.44 * s);
	ctx.lineTo(0, -.38 * s);
	ctx.closePath();
}
function buildSprites() {
	return PETAL_COLORS.map(([deep, light]) => {
		return BLURS.map((blur) => {
			const size = 104;
			const canvas = document.createElement("canvas");
			canvas.width = size;
			canvas.height = size;
			const ctx = canvas.getContext("2d");
			if (blur > 0) ctx.filter = `blur(${blur}px)`;
			ctx.translate(size / 2, size / 2);
			const gradient = ctx.createLinearGradient(0, -64 / 2, 0, SPRITE / 2);
			gradient.addColorStop(0, light);
			gradient.addColorStop(1, deep);
			ctx.fillStyle = gradient;
			petalPath(ctx, SPRITE);
			ctx.fill();
			ctx.filter = "none";
			ctx.globalCompositeOperation = "lighter";
			ctx.fillStyle = `${light}22`;
			petalPath(ctx, SPRITE * .8);
			ctx.fill();
			return canvas;
		});
	});
}
function createPetals(canvasElement, { reducedMotion = false } = {}) {
	const ctx = canvasElement.getContext("2d");
	const size = 104;
	const sprites = buildSprites();
	const random = rng(31337);
	let width = 0;
	let height = 0;
	let dpr = 1;
	let petals = [];
	let pointer = {
		x: .5,
		y: .5,
		smoothX: .5,
		smoothY: .5
	};
	let layerAlpha = 0;
	let visible = false;
	function spawn(initial) {
		const z = random();
		return {
			z,
			x: random() * width,
			y: initial ? random() * height : -60 - random() * 270,
			size: 9 + z * z * 44,
			speed: 18 + z * 46 + random() * 10,
			swayAmplitude: lerp(14, 44, random()),
			swayRate: lerp(.5, 1.4, random()),
			swayPhase: random() * Math.PI * 2,
			spin: (random() * 2 - 1) * .8,
			angle: random() * Math.PI * 2,
			flipRate: lerp(1.2, 3.4, random()),
			flip: random() * Math.PI * 2,
			colour: Math.floor(random() * PETAL_COLORS.length),
			blur: z > .88 ? 3 : z > .72 ? 2 : z < .12 ? 1 : 0,
			drift: 0,
			vertical: 0
		};
	}
	function resize() {
		dpr = Math.min(window.devicePixelRatio || 1, 2);
		width = window.innerWidth;
		height = window.innerHeight;
		canvasElement.width = Math.max(1, Math.round(width * dpr));
		canvasElement.height = Math.max(1, Math.round(height * dpr));
		canvasElement.style.width = `${width}px`;
		canvasElement.style.height = `${height}px`;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		let count = clamp(Math.round(width * height / 18e3), 30, 80);
		if (reducedMotion) count = Math.min(count, 24);
		petals = Array.from({ length: count }, () => spawn(true));
		petals.sort((a, b) => a.z - b.z);
	}
	function onPointerMove(event) {
		pointer.x = event.clientX / width;
		pointer.y = event.clientY / height;
	}
	resize();
	window.addEventListener("resize", resize);
	window.addEventListener("pointermove", onPointerMove, { passive: true });
	let last = performance.now();
	function draw(now, { gust = 0 } = {}) {
		const dt = clamp((now - last) / 1e3, 0, .05);
		last = now;
		ctx.clearRect(0, 0, width, height);
		pointer.smoothX = easeTo(pointer.smoothX, pointer.x, 3, dt);
		pointer.smoothY = easeTo(pointer.smoothY, pointer.y, 3, dt);
		if (visible) layerAlpha = easeTo(layerAlpha, 1, 1.2, dt);
		const mx = pointer.smoothX - .5;
		const my = pointer.smoothY - .5;
		ctx.globalAlpha = layerAlpha;
		for (const petal of petals) {
			if (gust > .001) {
				const awayX = petal.x / Math.max(width, 1) - .5;
				const awayY = petal.y / Math.max(height, 1) - .5;
				petal.drift = lerp(petal.drift, Math.sign(awayX) * 260 * clamp(Math.abs(awayX) * 2.2, .15, 1) * (.2 + petal.z) * gust, clamp(dt * 2.5, 0, 1));
				petal.vertical = lerp(petal.vertical, -160 * clamp(Math.abs(awayY) * 2, .1, 1) * (.2 + petal.z) * gust, clamp(dt * 2, 0, 1));
			} else {
				petal.drift *= Math.max(0, 1 - dt * 2.2);
				petal.vertical *= Math.max(0, 1 - dt * 2.2);
			}
			petal.swayPhase += petal.swayRate * dt;
			petal.angle += petal.spin * dt;
			petal.flip += petal.flipRate * dt;
			const fall = petal.speed * (1 + .6 * gust);
			petal.y += fall * dt + petal.vertical * dt;
			petal.x += petal.drift * dt;
			const sway = Math.sin(petal.swayPhase) * petal.swayAmplitude;
			const parallaxX = -(mx - .5) * 60 * (.2 + petal.z);
			const parallaxY = -(my - .5) * 34 * (.2 + petal.z);
			const flipScale = .25 + .75 * Math.abs(Math.cos(petal.flip));
			const alpha = (.6 + petal.z * .4) * (.55 + .45 * Math.abs(Math.cos(petal.flip)));
			if (petal.y - size > height || petal.x < -104 || petal.x > width + size) {
				Object.assign(petal, spawn(false));
				continue;
			}
			const sprite = sprites[petal.colour][petal.blur];
			ctx.save();
			ctx.globalAlpha = layerAlpha * alpha;
			ctx.translate(petal.x + sway + parallaxX, petal.y + parallaxY);
			ctx.rotate(petal.angle);
			ctx.scale(flipScale, 1);
			ctx.drawImage(sprite, -104 / 2, -104 / 2, size, size);
			ctx.restore();
		}
		ctx.globalAlpha = 1;
	}
	return {
		show() {
			visible = true;
		},
		draw,
		dispose() {
			window.removeEventListener("resize", resize);
			window.removeEventListener("pointermove", onPointerMove);
			ctx.clearRect(0, 0, width, height);
		}
	};
}
//#endregion
//#region src/canopy/sound.js
var SCALE = [
	220,
	261.63,
	293.66,
	349.23,
	392,
	523.25
];
function createAmbient() {
	let context = null;
	let master = null;
	let muffle = null;
	let enabled = false;
	let hovering = false;
	let nextChime = 0;
	let frame = 0;
	function noiseBuffer(sampleRate) {
		const length = Math.floor(sampleRate * 2);
		const buffer = new AudioBuffer({
			length,
			sampleRate,
			numberOfChannels: 1
		});
		const data = buffer.getChannelData(0);
		let lastValue = 0;
		for (let i = 0; i < length; i += 1) {
			const white = Math.random() * 2 - 1;
			lastValue = (lastValue + .02 * white) / 1.02;
			data[i] = lastValue * 3.2;
		}
		return buffer;
	}
	function build() {
		const AudioContextClass = window.AudioContext || window.webkitAudioContext;
		if (!AudioContextClass) return false;
		context = new AudioContextClass();
		master = context.createGain();
		master.gain.value = 0;
		muffle = context.createBiquadFilter();
		muffle.type = "lowpass";
		muffle.frequency.value = 12e3;
		muffle.Q.value = .4;
		muffle.connect(master);
		master.connect(context.destination);
		for (const [frequency, gain] of [
			[55, .05],
			[82.41, .028],
			[110, .016]
		]) {
			const oscillator = context.createOscillator();
			oscillator.type = "sine";
			oscillator.frequency.value = frequency;
			const level = context.createGain();
			level.gain.value = gain;
			oscillator.connect(level).connect(muffle);
			oscillator.start();
		}
		const noise = context.createBufferSource();
		noise.buffer = noiseBuffer(context.sampleRate);
		noise.loop = true;
		const band = context.createBiquadFilter();
		band.type = "bandpass";
		band.frequency.value = 1400;
		band.Q.value = .7;
		const noiseGain = context.createGain();
		noiseGain.gain.value = .05;
		const lfo = context.createOscillator();
		lfo.frequency.value = .07;
		const lfoGain = context.createGain();
		lfoGain.gain.value = .03;
		lfo.connect(lfoGain).connect(noiseGain.gain);
		noise.connect(band).connect(noiseGain).connect(muffle);
		noise.start();
		lfo.start();
		nextChime = context.currentTime + 1.5;
		return true;
	}
	function chime(at) {
		const oscillator = context.createOscillator();
		oscillator.type = "triangle";
		const fundamental = SCALE[Math.floor(Math.random() * SCALE.length)];
		oscillator.frequency.value = fundamental * (Math.random() < .3 ? 2 : 1);
		const level = context.createGain();
		level.gain.setValueAtTime(1e-4, at);
		level.gain.exponentialRampToValueAtTime(.05, at + .02);
		level.gain.exponentialRampToValueAtTime(1e-4, at + 2.6);
		oscillator.connect(level).connect(muffle);
		oscillator.start(at);
		oscillator.stop(at + 2.8);
	}
	function tick() {
		if (!context || !enabled) return;
		if (context.currentTime > nextChime) {
			chime(nextChime);
			nextChime += 1.6 + Math.random() * 3.4;
		}
		frame = requestAnimationFrame(tick);
	}
	function applyTarget() {
		if (!context) return;
		const target = enabled ? hovering ? .45 : 1 : 0;
		master.gain.setTargetAtTime(target * .9, context.currentTime, .35);
		muffle.frequency.setTargetAtTime(hovering ? 700 : 12e3, context.currentTime, .25);
	}
	return {
		get muted() {
			return !enabled;
		},
		toggleMute() {
			if (!context && !build()) return false;
			if (context.state === "suspended") context.resume();
			enabled = !enabled;
			applyTarget();
			if (enabled) tick();
			else cancelAnimationFrame(frame);
			return enabled;
		},
		setHover(value) {
			hovering = value;
			applyTarget();
		},
		dispose() {
			cancelAnimationFrame(frame);
			context?.close();
			context = null;
		}
	};
}
//#endregion
//#region src/canopy/index.ts
var SPRITES = [
	"canopy/sheet_a.png",
	"canopy/sheet_b.png",
	"canopy/rays.png"
];
var sheetCache = null;
function loadImage(url) {
	return new Promise((resolve) => {
		const image = new Image();
		image.crossOrigin = "anonymous";
		image.onload = () => resolve(image);
		image.onerror = () => resolve(null);
		image.decoding = "async";
		image.src = url;
	});
}
function loadSheets(root) {
	if (!sheetCache) sheetCache = Promise.all(SPRITES.map((path) => loadImage(`${root}${path}`))).then(([sheetA, sheetB, rays]) => sheetA && sheetB ? {
		sheetA,
		sheetB,
		rays: rays ?? sheetA
	} : null);
	return sheetCache;
}
var prefersReducedMotion = () => typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function idleController(mode, options, sound) {
	options.onMode?.(mode);
	options.onVisible?.();
	return {
		mode,
		setHover() {},
		toggleSound: () => sound ? sound.toggleMute() : false,
		dispose() {
			sound?.dispose();
		}
	};
}
async function startCanopy(options) {
	const { container, petalsCanvas, root } = options;
	if (prefersReducedMotion()) return idleController("fallback", options);
	const authored = await loadSheets(root);
	if (!container.isConnected) return idleController("fallback", options);
	const procedural = authored ? null : buildSpriteSheets();
	const sheetA = authored?.sheetA ?? procedural.sheetA;
	const sheetB = authored?.sheetB ?? procedural.sheetB;
	const rayCanvases = authored?.rays ? [authored.rays] : buildGodRays();
	const terrain = buildTerrainMap();
	const ambient = createAmbient();
	const petals = petalsCanvas && typeof petalsCanvas.getContext === "function" ? createPetals(petalsCanvas) : null;
	let engine = null;
	let raf = 0;
	let running = true;
	let onScreen = true;
	const visibility = () => {
		const rect = container.getBoundingClientRect();
		onScreen = !document.hidden && rect.bottom > 0 && rect.top < window.innerHeight;
		if (running && onScreen && !raf) raf = requestAnimationFrame(step);
		else if (!onScreen && raf) {
			cancelAnimationFrame(raf);
			raf = 0;
		}
	};
	const step = (now) => {
		raf = 0;
		if (!running || !onScreen) return;
		petals?.draw(now, { gust: engine ? clamp(engine.gust, 0, 1) : 0 });
		raf = requestAnimationFrame(step);
	};
	engine = createEngine({
		container,
		sheetA,
		sheetB,
		terrain,
		rayCanvases,
		scrollMode: "wheel",
		onIntroShown: () => {
			petals?.show();
			options.onVisible?.();
		}
	});
	if (!engine.ok) {
		engine.dispose?.();
		petals?.dispose();
		ambient.dispose();
		return idleController("fallback", options, ambient);
	}
	window.addEventListener("scroll", visibility, { passive: true });
	window.addEventListener("resize", visibility);
	document.addEventListener("visibilitychange", visibility);
	visibility();
	if (!raf) raf = requestAnimationFrame(step);
	options.onMode?.("on");
	return {
		mode: "on",
		setHover(active) {
			engine?.setHover?.(active);
			ambient.setHover(active);
		},
		toggleSound: () => ambient.toggleMute(),
		dispose() {
			running = false;
			if (raf) cancelAnimationFrame(raf);
			raf = 0;
			window.removeEventListener("scroll", visibility);
			window.removeEventListener("resize", visibility);
			document.removeEventListener("visibilitychange", visibility);
			engine?.dispose?.();
			petals?.dispose();
			ambient.dispose();
		}
	};
}
//#endregion
//#region src/sections/CanopyHero.tsx
function CanopyHero() {
	const hostRef = useRef(null);
	const petalsRef = useRef(null);
	const controllerRef = useRef(null);
	const [mode, setMode] = useState(null);
	const [revealed, setRevealed] = useState(false);
	const [soundOn, setSoundOn] = useState(false);
	useEffect(() => {
		const host = hostRef.current;
		if (!host) return;
		let cancelled = false;
		let timer = 0;
		const reveal = () => {
			if (!cancelled) setRevealed(true);
		};
		startCanopy({
			container: host,
			petalsCanvas: petalsRef.current,
			root: asset(""),
			onMode: (next) => {
				if (cancelled) return;
				setMode(next);
				if (next === "on") timer = window.setTimeout(reveal, 1100);
				else reveal();
			},
			onVisible: reveal
		}).then((controller) => {
			if (cancelled) {
				controller.dispose();
				return;
			}
			controllerRef.current = controller;
		}).catch(() => {
			reveal();
		});
		return () => {
			cancelled = true;
			if (timer) window.clearTimeout(timer);
			controllerRef.current?.dispose();
			controllerRef.current = null;
		};
	}, []);
	useEffect(() => {
		const root = document.documentElement;
		const body = document.body;
		root.classList.add("canopy-lock");
		body.classList.add("canopy-lock");
		return () => {
			root.classList.remove("canopy-lock");
			body.classList.remove("canopy-lock");
			window.scrollTo(0, 0);
		};
	}, []);
	const hover = (active) => () => controllerRef.current?.setHover(active);
	const links = site.nav.filter((link) => link.page);
	return /* @__PURE__ */ jsxs("section", {
		className: "canopy-hero",
		"data-webgl": mode ?? "pending",
		"data-revealed": revealed ? "yes" : "no",
		"aria-labelledby": "canopy-title",
		children: [
			/* @__PURE__ */ jsx("img", {
				className: "canopy-poster",
				src: asset(site.hero.image),
				alt: site.hero.imageAlt,
				width: 1600,
				height: 900
			}),
			/* @__PURE__ */ jsx("div", {
				className: "canopy-canvas",
				ref: hostRef,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsx("canvas", {
				className: "canopy-petals",
				ref: petalsRef,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "canopy-ui",
				children: [
					/* @__PURE__ */ jsxs("header", {
						className: "canopy-bar",
						children: [/* @__PURE__ */ jsx("a", {
							className: "canopy-logo",
							href: pageUrl("home"),
							children: site.hero.logo
						}), /* @__PURE__ */ jsxs("nav", {
							className: "canopy-nav",
							"aria-label": site.ui.navigation,
							children: [
								links.map((link) => /* @__PURE__ */ jsx("a", {
									href: pageUrl(link.page),
									onClick: () => void 0,
									children: link.label
								}, link.href)),
								/* @__PURE__ */ jsx(LanguageMenu, {}),
								/* @__PURE__ */ jsx("a", {
									className: "canopy-pill",
									href: pageUrl("visit"),
									onPointerEnter: hover(true),
									onPointerLeave: hover(false),
									onFocus: hover(true),
									onBlur: hover(false),
									children: site.hero.primary
								})
							]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "canopy-copy",
						children: [
							/* @__PURE__ */ jsx("h1", {
								id: "canopy-title",
								className: "canopy-display",
								children: site.hero.display
							}),
							/* @__PURE__ */ jsx("p", {
								className: "canopy-cap",
								children: site.hero.cap.map((line, index) => /* @__PURE__ */ jsxs("span", { children: [index > 0 && /* @__PURE__ */ jsx("br", {}), line] }, line))
							}),
							/* @__PURE__ */ jsx("a", {
								className: "canopy-go",
								href: pageUrl("visit"),
								"aria-label": site.hero.visitLabel,
								onPointerEnter: hover(true),
								onPointerLeave: hover(false),
								onFocus: hover(true),
								onBlur: hover(false),
								children: /* @__PURE__ */ jsx("svg", {
									viewBox: "0 0 24 24",
									"aria-hidden": "true",
									children: /* @__PURE__ */ jsx("path", { d: "M4 12h16M14 6l6 6-6 6" })
								})
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "canopy-corner",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "canopy-hint",
								children: site.hero.scrollHint
							}),
							/* @__PURE__ */ jsx("i", { "aria-hidden": "true" }),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								className: "canopy-sound",
								"aria-pressed": soundOn,
								"aria-label": site.hero.soundLabel,
								onClick: () => setSoundOn(controllerRef.current?.toggleSound() ?? false),
								children: /* @__PURE__ */ jsxs("svg", {
									viewBox: "0 0 24 24",
									"aria-hidden": "true",
									children: [
										/* @__PURE__ */ jsx("path", { d: "M4 9.5v5h3.5L12 18V6L7.5 9.5Z" }),
										/* @__PURE__ */ jsx("path", {
											className: "w",
											d: "M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"
										}),
										/* @__PURE__ */ jsx("path", {
											className: "x",
											d: "m16 10 4 4m0-4-4 4"
										})
									]
								})
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
//#region src/pages/HomePage.tsx
function HomePage() {
	return /* @__PURE__ */ jsx(CanopyHero, {});
}
//#endregion
//#region src/components/SectionHeading.tsx
function SectionHeading({ eyebrow, title, intro }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "section-heading",
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
			className: "eyebrow",
			children: eyebrow
		}), /* @__PURE__ */ jsx("h2", { children: title })] }), intro && /* @__PURE__ */ jsx("p", {
			className: "section-intro",
			children: intro
		})]
	});
}
//#endregion
//#region src/sections/Projects.tsx
function Projects({ collection = false }) {
	const [filter, setFilter] = useState(site.work.allLabel);
	const filters = [site.work.allLabel, ...new Set(site.work.items.map((item) => item.category))];
	return /* @__PURE__ */ jsx("section", {
		id: "work",
		className: "work-section section",
		children: /* @__PURE__ */ jsxs("div", {
			className: "container",
			children: [
				/* @__PURE__ */ jsx(SectionHeading, { ...site.work }),
				collection && /* @__PURE__ */ jsx("div", {
					className: "filters",
					role: "group",
					"aria-label": site.ui.categories,
					children: filters.map((value) => /* @__PURE__ */ jsx("button", {
						type: "button",
						"aria-pressed": filter === value,
						onClick: () => setFilter(value),
						children: value
					}, value))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "project-grid",
					children: site.work.items.filter((item) => filter === site.work.allLabel || item.category === filter).map((item) => /* @__PURE__ */ jsx("article", {
						className: "project",
						children: /* @__PURE__ */ jsxs("a", {
							className: "project-open",
							href: pageUrl("project", { id: item.id }),
							"aria-label": `${site.ui.viewProject}：${item.name}`,
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "project-image",
									children: [
										/* @__PURE__ */ jsx("img", {
											src: asset(item.image),
											alt: item.imageAlt,
											width: "720",
											height: "540",
											loading: "lazy"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "project-label",
											children: site.ui.projectLabel
										}),
										/* @__PURE__ */ jsx("span", {
											className: "project-arrow",
											children: /* @__PURE__ */ jsx(Arrow, { diagonal: true })
										})
									]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "project-heading",
									children: [/* @__PURE__ */ jsx("h3", { children: item.name }), /* @__PURE__ */ jsx("span", { children: item.category })]
								}),
								/* @__PURE__ */ jsx("p", { children: item.summary })
							]
						})
					}, item.id))
				}),
				!collection && /* @__PURE__ */ jsxs("a", {
					className: "text-link collection-link",
					href: pageUrl("projects"),
					children: [site.ui.allProjects, /* @__PURE__ */ jsx(Arrow, {})]
				})
			]
		})
	});
}
//#endregion
//#region src/pages/ProjectsPage.tsx
function ProjectsPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
		className: "container page-title",
		children: [/* @__PURE__ */ jsx("p", {
			className: "eyebrow",
			children: site.brand.name
		}), /* @__PURE__ */ jsx("h1", { children: site.work.pageTitle })]
	}), /* @__PURE__ */ jsx(Projects, { collection: true })] });
}
//#endregion
//#region src/pages/ProjectPage.tsx
function ProjectPage() {
	const project = site.work.items.find((item) => item.id === projectId);
	if (!project) return /* @__PURE__ */ jsxs("section", {
		className: "container section",
		children: [/* @__PURE__ */ jsx("h1", { children: site.ui.notFound }), /* @__PURE__ */ jsx("a", {
			className: "text-link",
			href: pageUrl("projects"),
			children: site.ui.backProjects
		})]
	});
	return /* @__PURE__ */ jsxs("article", {
		className: "container project-detail",
		children: [
			/* @__PURE__ */ jsxs("nav", {
				className: "breadcrumbs",
				"aria-label": site.ui.navigation,
				children: [
					/* @__PURE__ */ jsx("a", {
						href: pageUrl(),
						children: site.ui.home
					}),
					/* @__PURE__ */ jsx("span", { children: "/" }),
					/* @__PURE__ */ jsx("a", {
						href: pageUrl("projects"),
						children: site.work.pageTitle
					}),
					/* @__PURE__ */ jsx("span", { children: "/" }),
					/* @__PURE__ */ jsx("span", { children: project.name })
				]
			}),
			/* @__PURE__ */ jsxs("header", {
				className: "detail-heading",
				children: [
					/* @__PURE__ */ jsxs("p", {
						className: "eyebrow",
						children: [
							site.ui.projectLabel,
							" / ",
							project.category
						]
					}),
					/* @__PURE__ */ jsx("h1", { children: project.name }),
					/* @__PURE__ */ jsx("p", { children: project.summary })
				]
			}),
			/* @__PURE__ */ jsx("img", {
				className: "detail-cover",
				src: asset(project.image),
				alt: project.imageAlt
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "detail-body",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("h2", { children: site.ui.projectIntro }),
					/* @__PURE__ */ jsx("p", { children: project.detail }),
					/* @__PURE__ */ jsx("h3", {
						className: "detail-subheading",
						children: site.ui.wineNotes
					}),
					/* @__PURE__ */ jsx("ul", {
						className: "detail-notes",
						children: project.notes.map((note) => /* @__PURE__ */ jsx("li", { children: note }, note))
					})
				] }), /* @__PURE__ */ jsxs("aside", { children: [
					/* @__PURE__ */ jsx("h2", { children: site.ui.vineyardFacts }),
					/* @__PURE__ */ jsxs("dl", {
						className: "detail-specs",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", { children: site.ui.wineVintage }), /* @__PURE__ */ jsx("dd", { children: project.vintage })] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", { children: site.ui.wineRegion }), /* @__PURE__ */ jsx("dd", { children: project.region })] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", { children: site.ui.wineStyle }), /* @__PURE__ */ jsx("dd", { children: project.category })] })
						]
					}),
					/* @__PURE__ */ jsx("h3", {
						className: "detail-subheading",
						children: site.ui.deliverables
					}),
					/* @__PURE__ */ jsx("ul", { children: project.deliverables.map((item) => /* @__PURE__ */ jsx("li", { children: item }, item)) })
				] })]
			}),
			/* @__PURE__ */ jsxs("a", {
				className: "text-link",
				href: pageUrl("projects"),
				children: ["← ", site.ui.backProjects]
			})
		]
	});
}
//#endregion
//#region src/sections/About.tsx
function About() {
	return /* @__PURE__ */ jsx("section", {
		id: "about",
		className: "about-section",
		children: /* @__PURE__ */ jsxs("div", {
			className: "container about-grid",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
				className: "eyebrow",
				children: site.about.eyebrow
			}), /* @__PURE__ */ jsx("h2", { children: site.about.title })] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
				className: "about-description",
				children: site.about.description
			}), /* @__PURE__ */ jsx("ul", { children: site.about.principles.map((value, i) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsxs("span", { children: ["0", i + 1] }), value] }, value)) })] })]
		})
	});
}
//#endregion
//#region src/pages/StoryPage.tsx
function StoryPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
		className: "container page-title",
		children: [/* @__PURE__ */ jsx("p", {
			className: "eyebrow",
			children: site.story.eyebrow
		}), /* @__PURE__ */ jsx("h1", { children: site.story.pageTitle })]
	}), /* @__PURE__ */ jsxs("div", {
		className: "page-flow",
		children: [
			/* @__PURE__ */ jsx("section", {
				className: "container story-lead",
				children: /* @__PURE__ */ jsx("p", { children: site.story.lead })
			}),
			/* @__PURE__ */ jsx("section", {
				className: "container section story-body",
				children: site.story.paragraphs.map((paragraph) => /* @__PURE__ */ jsx("p", { children: paragraph }, paragraph))
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "container section",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "story-subheading",
					children: site.ui.storyTimeline
				}), /* @__PURE__ */ jsx("ol", {
					className: "story-timeline",
					children: site.story.timeline.map((entry) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("span", {
						className: "story-year",
						children: entry.year
					}), /* @__PURE__ */ jsxs("div", {
						className: "story-entry",
						children: [/* @__PURE__ */ jsx("h3", { children: entry.title }), /* @__PURE__ */ jsx("p", { children: entry.description })]
					})] }, entry.year))
				})]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "container section story-quote",
				children: /* @__PURE__ */ jsxs("blockquote", { children: [/* @__PURE__ */ jsx("p", { children: site.story.quote }), /* @__PURE__ */ jsx("footer", { children: site.story.signature })] })
			}),
			/* @__PURE__ */ jsx(About, {})
		]
	})] });
}
//#endregion
//#region src/sections/Vineyard.tsx
function Vineyard() {
	return /* @__PURE__ */ jsxs("section", {
		id: "vineyard",
		className: "section container vineyard-section",
		children: [
			/* @__PURE__ */ jsx(SectionHeading, { ...site.vineyard }),
			/* @__PURE__ */ jsx("h3", {
				className: "vineyard-facts-label",
				children: site.ui.vineyardFacts
			}),
			/* @__PURE__ */ jsx("dl", {
				className: "vineyard-facts",
				children: site.vineyard.facts.map((fact) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", { children: fact.label }), /* @__PURE__ */ jsx("dd", { children: fact.value })] }, fact.label))
			}),
			/* @__PURE__ */ jsx("div", {
				className: "vineyard-terraces",
				children: site.vineyard.terraces.map((terrace, index) => /* @__PURE__ */ jsxs("article", { children: [
					/* @__PURE__ */ jsxs("span", {
						className: "vineyard-index",
						children: ["0", index + 1]
					}),
					/* @__PURE__ */ jsx("h3", { children: terrace.title }),
					/* @__PURE__ */ jsx("p", { children: terrace.description })
				] }, terrace.title))
			})
		]
	});
}
//#endregion
//#region src/sections/Services.tsx
function Services() {
	return /* @__PURE__ */ jsxs("section", {
		id: "services",
		className: "section container",
		children: [/* @__PURE__ */ jsx(SectionHeading, { ...site.services }), /* @__PURE__ */ jsx("div", {
			className: "service-grid",
			children: site.services.items.map((item, index) => /* @__PURE__ */ jsxs("article", {
				className: "service",
				children: [
					/* @__PURE__ */ jsxs("span", {
						className: "service-number",
						children: ["0", index + 1]
					}),
					/* @__PURE__ */ jsx("h3", { children: item.title }),
					/* @__PURE__ */ jsx("p", { children: item.description }),
					/* @__PURE__ */ jsx("ul", {
						className: "tags",
						children: item.tags.map((tag) => /* @__PURE__ */ jsx("li", { children: tag }, tag))
					}),
					/* @__PURE__ */ jsx("a", {
						href: "#contact",
						className: "service-link",
						"aria-label": `${site.hero.primary}：${item.title}`,
						children: /* @__PURE__ */ jsx(Arrow, { diagonal: true })
					})
				]
			}, item.id))
		})]
	});
}
//#endregion
//#region src/sections/Faq.tsx
function Faq() {
	return /* @__PURE__ */ jsxs("section", {
		className: "section container faq-section",
		"aria-labelledby": "faq-title",
		children: [/* @__PURE__ */ jsx("h2", {
			id: "faq-title",
			children: site.faq.title
		}), /* @__PURE__ */ jsx("div", { children: site.faq.items.map((item) => /* @__PURE__ */ jsxs("details", {
			name: "faq",
			children: [/* @__PURE__ */ jsxs("summary", { children: [item.question, /* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				children: "+"
			})] }), /* @__PURE__ */ jsx("p", { children: item.answer })]
		}, item.question)) })]
	});
}
//#endregion
//#region src/pages/VineyardPage.tsx
function VineyardPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
		className: "container page-title",
		children: [/* @__PURE__ */ jsx("p", {
			className: "eyebrow",
			children: site.brand.name
		}), /* @__PURE__ */ jsx("h1", { children: site.vineyard.pageTitle })]
	}), /* @__PURE__ */ jsxs("div", {
		className: "page-flow",
		children: [
			/* @__PURE__ */ jsx(Vineyard, {}),
			/* @__PURE__ */ jsx(Services, {}),
			/* @__PURE__ */ jsx(Faq, {})
		]
	})] });
}
//#endregion
//#region src/sections/VisitExperiences.tsx
function VisitExperiences() {
	return /* @__PURE__ */ jsxs("section", {
		id: "visit",
		className: "section container visit-section",
		children: [
			/* @__PURE__ */ jsx(SectionHeading, { ...site.visit }),
			/* @__PURE__ */ jsx("div", {
				className: "experience-grid",
				children: site.visit.experiences.map((experience) => /* @__PURE__ */ jsxs("article", {
					className: "experience",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "experience-top",
							children: [/* @__PURE__ */ jsx("h3", { children: experience.title }), /* @__PURE__ */ jsxs("span", {
								className: "experience-duration",
								children: [
									site.ui.experienceDuration,
									" · ",
									experience.duration
								]
							})]
						}),
						/* @__PURE__ */ jsx("p", { children: experience.description }),
						/* @__PURE__ */ jsx("h4", {
							className: "experience-subheading",
							children: site.ui.experienceIncludes
						}),
						/* @__PURE__ */ jsx("ul", {
							className: "experience-includes",
							children: experience.includes.map((item) => /* @__PURE__ */ jsx("li", { children: item }, item))
						}),
						/* @__PURE__ */ jsxs("a", {
							className: "experience-link",
							href: "#contact",
							children: [site.hero.primary, /* @__PURE__ */ jsx(Arrow, { diagonal: true })]
						})
					]
				}, experience.id))
			}),
			/* @__PURE__ */ jsx("p", {
				className: "visit-note",
				children: site.visit.note
			})
		]
	});
}
//#endregion
//#region src/sections/Booking.tsx
function Booking() {
	return /* @__PURE__ */ jsx("section", {
		id: "booking",
		className: "section container booking-section",
		children: /* @__PURE__ */ jsxs("div", {
			className: "booking-grid",
			children: [/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("p", {
					className: "eyebrow",
					children: site.booking.eyebrow
				}),
				/* @__PURE__ */ jsx("h2", { children: site.booking.title }),
				/* @__PURE__ */ jsx("p", {
					className: "booking-description",
					children: site.booking.description
				}),
				/* @__PURE__ */ jsxs("dl", {
					className: "booking-lines",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", { children: site.booking.addressLabel }), /* @__PURE__ */ jsx("dd", { children: business.address })] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", { children: site.booking.phoneLabel }), /* @__PURE__ */ jsx("dd", { children: business.phone })] }),
						business.email && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", { children: site.contact.emailLabel }), /* @__PURE__ */ jsx("dd", { children: /* @__PURE__ */ jsx("a", {
							className: "text-link",
							href: `mailto:${business.email}`,
							children: business.email
						}) })] })
					]
				})
			] }), /* @__PURE__ */ jsxs("aside", {
				className: "booking-side",
				children: [
					/* @__PURE__ */ jsx("h3", { children: site.booking.hoursLabel }),
					/* @__PURE__ */ jsx("dl", {
						className: "booking-hours",
						children: site.booking.hours.map((row) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", { children: row.label }), /* @__PURE__ */ jsx("dd", { children: row.value })] }, row.label))
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "booking-note",
						children: [/* @__PURE__ */ jsx("span", {
							className: "demo-label",
							children: site.ui.demoLabel
						}), site.booking.note]
					}),
					/* @__PURE__ */ jsxs("a", {
						className: "button primary",
						href: "#contact",
						children: [site.hero.primary, /* @__PURE__ */ jsx(Arrow, { diagonal: true })]
					})
				]
			})]
		})
	});
}
//#endregion
//#region src/sections/Process.tsx
function Process() {
	return /* @__PURE__ */ jsxs("section", {
		id: "process",
		className: "section container process-section",
		children: [/* @__PURE__ */ jsx(SectionHeading, { ...site.process }), /* @__PURE__ */ jsx("ol", {
			className: "process-grid",
			children: site.process.items.map((item, index) => /* @__PURE__ */ jsxs("li", { children: [
				/* @__PURE__ */ jsx("span", { children: index + 1 }),
				/* @__PURE__ */ jsx("h3", { children: item.title }),
				/* @__PURE__ */ jsx("p", { children: item.description })
			] }, item.title))
		})]
	});
}
//#endregion
//#region src/pages/VisitPage.tsx
function VisitPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
		className: "container page-title",
		children: [/* @__PURE__ */ jsx("p", {
			className: "eyebrow",
			children: site.visit.eyebrow
		}), /* @__PURE__ */ jsx("h1", { children: site.visit.pageTitle })]
	}), /* @__PURE__ */ jsxs("div", {
		className: "page-flow",
		children: [
			/* @__PURE__ */ jsx(VisitExperiences, {}),
			/* @__PURE__ */ jsx(Process, {}),
			/* @__PURE__ */ jsx(Booking, {}),
			/* @__PURE__ */ jsx(Faq, {})
		]
	})] });
}
//#endregion
//#region src/pages/ContactPage.tsx
function ContactPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
		className: "container page-title",
		children: [/* @__PURE__ */ jsx("p", {
			className: "eyebrow",
			children: site.booking.eyebrow
		}), /* @__PURE__ */ jsx("h1", { children: site.booking.pageTitle })]
	}), /* @__PURE__ */ jsxs("div", {
		className: "page-flow",
		children: [/* @__PURE__ */ jsx(Booking, {}), /* @__PURE__ */ jsx(VisitExperiences, {})]
	})] });
}
//#endregion
//#region src/pages/components.ts
var components = {
	HomePage,
	ProjectsPage,
	ProjectPage,
	StoryPage,
	VineyardPage,
	VisitPage,
	ContactPage
};
//#endregion
//#region src/App.tsx
function App() {
	const definition = registry_default.find((item) => item.id === page);
	const Page = definition && components[definition.component];
	if (!Page) throw new Error(`Missing page component: ${page}`);
	const bare = page === "home";
	return /* @__PURE__ */ jsxs("div", {
		id: "top",
		children: [
			/* @__PURE__ */ jsx("a", {
				className: "skip-link",
				href: "#main",
				children: site.ui.skip
			}),
			bare ? null : /* @__PURE__ */ jsx(Header, {}),
			/* @__PURE__ */ jsxs("main", {
				id: "main",
				children: [/* @__PURE__ */ jsx(Page, {}), bare ? null : /* @__PURE__ */ jsx(Contact, {})]
			})
		]
	});
}
//#endregion
//#region src/pages/definitions.js
function getValue(object, path) {
	return path.split(".").reduce((value, key) => value?.[key], object);
}
function expandPages(content, registry) {
	return registry.flatMap((definition) => {
		const records = definition.collection ? getValue(content, definition.collection) : [null];
		if (!Array.isArray(records)) throw new Error(`Invalid collection: ${definition.collection}`);
		return records.map((record) => {
			const title = getValue(record ?? content, definition.title);
			const description = definition.description ? getValue(record ?? content, definition.description) : content.meta.description;
			if (typeof title !== "string" || typeof description !== "string") throw new Error(`Missing page metadata: ${definition.id}`);
			return {
				page: definition.id,
				id: record?.id ?? "",
				title: definition.id === "home" ? title : `${title} | ${content.meta.title}`,
				description
			};
		});
	});
}
//#endregion
//#region src/render.tsx
function renderPages() {
	const pages = [];
	for (const entry of config_default.locales) {
		const content = dictionaries[entry.code];
		for (const route of expandPages(content, registry_default)) {
			configurePage(entry.code, route.page, route.id);
			const path = routePath(config_default, entry.code, route.page, route.id);
			pages.push({
				...route,
				locale: entry.code,
				path,
				root: rootPrefix(path),
				html: renderToString(/* @__PURE__ */ jsx(App, {}))
			});
		}
	}
	return pages;
}
//#endregion
export { renderPages };
