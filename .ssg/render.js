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
	about: () => about$2,
	booking: () => booking$2,
	brand: () => brand$2,
	contact: () => contact$2,
	default: () => en_US_default,
	faq: () => faq$2,
	hero: () => hero$2,
	meta: () => meta$2,
	nav: () => nav$2,
	process: () => process$2,
	services: () => services$2,
	story: () => story$2,
	ui: () => ui$2,
	vineyard: () => vineyard$2,
	visit: () => visit$2,
	work: () => work$2
});
var brand$2 = {
	"name": "Wisteria",
	"english": "紫藤花园",
	"mark": "W",
	"descriptor": "Cultural tourism · Horticulture · Flower corridor",
	"copyright": "Wisteria 紫藤花园 (fictional demo brand)"
};
var nav$2 = [
	{
		"label": "Home",
		"href": "#top",
		"page": "home"
	},
	{
		"label": "Garden Story",
		"href": "#story",
		"page": "story"
	},
	{
		"label": "The Garden",
		"href": "#vineyard",
		"page": "vineyard"
	},
	{
		"label": "Experiences",
		"href": "#visit",
		"page": "visit"
	},
	{
		"label": "Book a Visit",
		"href": "#contact",
		"page": "contact"
	},
	{
		"label": "Case Studies",
		"href": "#work",
		"page": "projects"
	}
];
var hero$2 = {
	"eyebrow": "Cultural tourism · Horticulture · Flower corridor",
	"logo": "Wisteria",
	"display": "Draped in light.",
	"cap": ["A breathing wisteria corridor, born from century-old vines.", "Cultivation · Design · Tourism — bringing wisteria back to city life."],
	"visitLabel": "Book bloom season",
	"title": ["Where the wisteria hangs", "Draped in light"],
	"description": "Wisteria Garden is a cultural tourism and horticulture space anchored by century-old wisteria vines. From rescued mountain stumps, hand-built corridors, and three years of root cultivation to the first bloom — racemes cascade overhead and the whole corridor sways like a sea.",
	"primary": "Book bloom season",
	"secondary": "Explore the garden",
	"image": "images/canopy-poster.svg",
	"imageAlt": "Night illustration of a wisteria flower corridor (demo artwork)",
	"caption": "Racemes hang like a corridor; the light waits at the end.",
	"scrollHint": "Scroll to roam",
	"soundLabel": "Toggle ambient sound",
	"loading": "The canopy is blooming"
};
var services$2 = {
	"eyebrow": "01 / Services",
	"title": "From a single vine\nto a sea of purple.",
	"intro": "Full-lifecycle wisteria services spanning cultivation, garden design, flower-season tourism, and long-term care. The following are demo business lines.",
	"items": [
		{
			"id": "vine-cultivation",
			"title": "Heritage Vine Cultivation (sample)",
			"description": "Rescue century-old wisteria stumps from the wild, acclimate them in our nursery, and cultivate umbrella-shaped canopies through patient root care.",
			"tags": [
				"heritage rescue",
				"3-year rooting",
				"sample"
			]
		},
		{
			"id": "garden-design",
			"title": "Garden Design (sample)",
			"description": "Custom wisteria trellis and climbing structures for courtyards, rooftops, corridors, and facades — balancing beauty, load-bearing, and maintenance access.",
			"tags": [
				"space planning",
				"structural safety",
				"sample"
			]
		},
		{
			"id": "flower-tourism",
			"title": "Bloom-Season Tourism (sample)",
			"description": "Design garden openings, night-light tours, themed markets, and guided routes around peak bloom — turning wisteria corridors into destinations.",
			"tags": [
				"peak-season events",
				"guided tours",
				"sample"
			]
		},
		{
			"id": "maintenance",
			"title": "Horticulture Care (sample)",
			"description": "Seasonal pruning, fertilisation, pest management and trellis upkeep to keep vines healthy, flowering abundant, and ornamental lifespan long.",
			"tags": [
				"four-season care",
				"bloom guarantee",
				"sample"
			]
		},
		{
			"id": "cultural-products",
			"title": "Wisteria Creative (sample)",
			"description": "Floral installations, dried-flower products, themed tea ceremonies and visual content inspired by wisteria — bringing it into everyday city life.",
			"tags": [
				"floral art",
				"content creation",
				"sample"
			]
		}
	]
};
var work$2 = {
	"eyebrow": "02 / Projects",
	"title": "From trellis\nto flower sea.",
	"intro": "The projects below are fictional demo records used to show collection and detail pages. They do not represent real projects, data, or partnerships.",
	"allLabel": "All",
	"pageTitle": "Projects",
	"items": [
		{
			"id": "urban-pergola",
			"name": "Urban Wisteria Corridor",
			"category": "Public space",
			"summary": "A 120-metre wisteria pergola in a city park — flowers in spring, shade in summer.",
			"image": "images/project-urban.jpg",
			"imageAlt": "Urban wisteria corridor (stock photo)",
			"detail": "Demo project: a lightweight steel frame designed over an existing walkway, planted with multi-flora and Japanese wisteria in mixed rows. After three years, spring flower coverage reaches 85%. Replace with actual length, varieties, and survival data for real projects.",
			"deliverables": [
				"Corridor structural plan",
				"Climbing and pruning guide",
				"3-year maintenance schedule (sample)"
			],
			"vintage": "2023 (sample)",
			"region": "City park (sample)",
			"notes": [
				"Steel + treated wood (sample)",
				"Mixed wisteria species (sample)",
				"Spring bloom · summer shade (sample)"
			]
		},
		{
			"id": "private-courtyard",
			"name": "Private Courtyard Wisteria",
			"category": "Residential garden",
			"summary": "An entrance arch and climbing wall designed for a detached home, creating a private flower-viewing space.",
			"image": "images/project-courtyard.jpg",
			"imageAlt": "Courtyard wisteria on a white wall (stock photo)",
			"detail": "Demo project: using the courtyard wall as a climbing surface with a small arch feature, planted with dwarf wisteria kept under 4 metres. For real projects, fill in actual varieties, area, and design specs.",
			"deliverables": [
				"Courtyard wisteria design",
				"Plant supply and planting",
				"Year-one care guide (sample)"
			],
			"vintage": "2024 (sample)",
			"region": "Private residence (sample)",
			"notes": [
				"Dwarf variety · compact size (sample)",
				"Wall-climb + arch combo (sample)",
				"Flowering April–May (sample)"
			]
		},
		{
			"id": "flower-valley",
			"name": "Flower Valley Resort",
			"category": "Cultural tourism",
			"summary": "A thousand-vine wisteria valley in a scenic area, built around bloom-season tourism.",
			"image": "images/project-valley.jpg",
			"imageAlt": "Hanging wisteria flower valley (stock photo)",
			"detail": "Demo project: terraced hillside converted into zoned wisteria sea, with walkways, viewing platforms, and market spaces. The site never states volumes because figures are fictional.",
			"deliverables": [
				"Valley master plan",
				"Bloom-event programming (sample)",
				"Infrastructure recommendations"
			],
			"vintage": "2022 (sample)",
			"region": "Valley scenic area (sample)",
			"notes": [
				"1000+ vines planted (sample)",
				"Day tours + night lighting (sample)",
				"Estimated 50,000 annual visitors (sample)"
			]
		},
		{
			"id": "art-installation",
			"name": "Wisteria Art Installation",
			"category": "Public art",
			"summary": "Living wisteria woven through sculptural steel, creating a growing public artwork.",
			"image": "images/project-installation.jpg",
			"imageAlt": "Wisteria bloom as an art installation (stock photo)",
			"detail": "Demo project: stainless-steel armature shaped like a frozen waterfall, trained with wisteria that transforms the piece over time. Real collaborations need artist credit, dimensions, and care protocols.",
			"deliverables": [
				"Structural design",
				"Plant training scheme",
				"Annual maintenance plan (sample)"
			],
			"vintage": "2024 (sample)",
			"region": "Commercial plaza (sample)",
			"notes": [
				"Steel frame + living vines (sample)",
				"Seasonal visual changes (sample)",
				"Night lighting integration (sample)"
			]
		},
		{
			"id": "vertical-garden",
			"name": "Vertical Wisteria Facade",
			"category": "Vertical greening",
			"summary": "Wisteria growing up building roofs and facades, cooling and greening the city.",
			"image": "images/project-vertical.jpg",
			"imageAlt": "Vertical wisteria facade curtain (stock photo)",
			"detail": "Demo project: structural load assessment paired with planter troughs and wire-mesh trellis, using drought-tolerant shallow-root wisteria lines for seasonal flower curtains on building exteriors.",
			"deliverables": [
				"Load assessment support",
				"Vertical greening system design",
				"Irrigation and care plan (sample)"
			],
			"vintage": "2025 (sample)",
			"region": "Urban building (sample)",
			"notes": [
				"Trough + wire trellis (sample)",
				"Drought-tolerant cultivars (sample)",
				"Summer shade and energy saving (sample)"
			]
		}
	]
};
var process$2 = {
	"eyebrow": "03 / From one vine to a sea",
	"title": "Six steps to a wisteria bloom.",
	"items": [
		{
			"title": "Select & Propagate",
			"description": "Choose wisteria varieties matched to site conditions; source heritage stumps from the wild or propagate from our nursery stock."
		},
		{
			"title": "Build & Train",
			"description": "Design and construct trellis structures, complete planting and initial training to guide the main vine along the intended path."
		},
		{
			"title": "Shape the Canopy",
			"description": "Years of winter pruning and tying to build an umbrella or corridor-shaped crown, establishing a stable flowering framework."
		},
		{
			"title": "Promote Bloom",
			"description": "Scientific water and nutrient management, NPK balance adjustment, and pruning to trigger dense flower racemes and reliable bloom timing."
		},
		{
			"title": "Peak-Season Operations",
			"description": "Plan garden openings, guided tours, photo spots, and market events — converting the bloom window into a cultural tourism experience."
		},
		{
			"title": "Long-Term Care",
			"description": "Post-flower pruning, winter sanitation, pest control, and soil improvement to guarantee next year's bloom and vine health."
		}
	]
};
var about$2 = {
	"eyebrow": "04 / The garden",
	"title": "One old vine came\nbefore the garden.",
	"description": "Wisteria Garden is a fictional demo brand: century-old stumps rescued from the mountains, a first hand-built corridor, the first bloom after three years of patient root work, and then a walkable sea of purple. We believe a corridor of flowers can transform a space, so everything starts with the vine.",
	"principles": [
		"Care for the vine first; talk about flowers later",
		"Label data honestly; invent no awards or figures",
		"Open the garden for people to walk through, not view from a fence"
	]
};
var story$2 = {
	"pageTitle": "Garden story",
	"eyebrow": "OUR STORY · demo brand",
	"lead": "Wisteria Garden was not built overnight. It began with a single seed found in the mountains, went through trellis-building and three years of root cultivation, earned its first bloom, grew into a flower sea, and is now reaching into the city.",
	"timeline": [
		{
			"year": "2015",
			"title": "A single seed: rescuing heritage stumps",
			"description": "Sample year: wisteria stumps brought back from the mountains, a nursery plot cleared on the slope, acclimatisation begins.",
			"image": "images/story-act1.jpg",
			"imageAlt": "wisteria raceme close-up (stock)"
		},
		{
			"year": "2017",
			"title": "Building the frame: first corridor",
			"description": "A twelve-metre corridor assembled from local timber, with the main vine trained overhead — the foundation for shaping.",
			"image": "images/story-act2.jpg",
			"imageAlt": "heritage vine trained onto a frame (stock)"
		},
		{
			"year": "2020",
			"title": "Shaping the canopy: three years of pruning",
			"description": "After three consecutive winters of structural pruning, the old vine forms an umbrella canopy; roots anchor firmly beneath the trellis.",
			"image": "images/story-act4.jpg",
			"imageAlt": "corridor structure taking shape (stock)"
		},
		{
			"year": "2021",
			"title": "First bloom: the corridor appears",
			"description": "The heritage vine flowers for the first time — a dozen racemes hang overhead. Small in quantity, but it confirms the direction.",
			"image": "images/story-act3.jpg",
			"imageAlt": "first-bloom racemes (stock)"
		},
		{
			"year": "2023",
			"title": "A sea of flowers: garden expansion",
			"description": "Nursery grows to over a thousand plants; the garden expands from one corridor to walkable flower valleys. Visitors begin arriving.",
			"image": "images/story-kawachi.jpg",
			"imageAlt": "flower tunnel in full bloom (stock)"
		},
		{
			"year": "2025",
			"title": "Into the city: design and operations",
			"description": "Wisteria Garden starts exporting garden design and cultural tourism operations, bringing wisteria to city courtyards, rooftops, and public spaces.",
			"image": "images/project-urban.jpg",
			"imageAlt": "city flower viewing (stock)"
		}
	],
	"quote": "During the weeks the wisteria is in bloom, nobody under the corridor needs to talk; when the wind passes, the whole sea of purple sways like breathing.",
	"signature": "— fictional founder, demo quotation",
	"hero": {
		"image": "images/story-hero.jpg",
		"imageAlt": "Wisteria corridor entrance path (stock photo)"
	},
	"acts": [
		{
			"image": "images/story-act2.jpg",
			"imageAlt": "heritage wisteria stump climbing a trellis (stock photo)",
			"title": "A single stump, rooting in unfamiliar soil",
			"body": "At first it was just one gnarled stump rescued from a mountainside — thick, twisted, showing no sign of future flowers. We built the simplest frame, watered it through the first year, and waited for it to root in unfamiliar soil."
		},
		{
			"image": "images/story-act4.jpg",
			"imageAlt": "wisteria corridor walkway (stock photo)",
			"title": "A twelve-metre corridor, learning to prune",
			"body": "In the second year, the frame became a twelve-metre corridor, and the main vine finally reached the far end. We started learning to prune: which side branches to keep as structure, which vigorous shoots to cut to trigger flower buds. The real craft came only after the third-year first bloom."
		},
		{
			"image": "images/story-act3.jpg",
			"imageAlt": "close-up of hanging wisteria racemes (stock photo)",
			"title": "The first bloom, looking up beneath the beams",
			"body": "That first flowering produced barely a dozen racemes, sparsely strung overhead. But standing beneath them and looking up, we knew this was worth continuing — the old vine had come alive, and the corridor had its shadow."
		},
		{
			"image": "images/project-urban.jpg",
			"imageAlt": "visitors beneath blooming wisteria (stock photo)",
			"title": "A sea of flowers, reaching into the city",
			"body": "Then came expansion: the nursery grew to over a thousand seedlings, the garden spread from one corridor to several hundred metres of flower valley. We began receiving visitors, and started bringing wisteria to city courtyards, rooftops, and parks — so it no longer only grows wild in the mountains."
		}
	],
	"quoteBg": {
		"image": "images/story-act1.jpg",
		"imageAlt": "Soft-lit wisteria racemes (stock photo)"
	}
};
var vineyard$2 = {
	"pageTitle": "Garden Zones & Bloom Calendar",
	"eyebrow": "01 / Garden Zones & Bloom Calendar",
	"title": "Zones, flowering\nand vine archives.",
	"intro": "The figures below are placeholders that show what a garden page can hold; they are not real operating data.",
	"facts": [
		{
			"label": "Total area",
			"value": "45 mu (sample)"
		},
		{
			"label": "Heritage vines",
			"value": "120 plants (sample)"
		},
		{
			"label": "Corridor length",
			"value": "680 m total (sample)"
		},
		{
			"label": "Annual visitors",
			"value": "80,000 (fictional)"
		},
		{
			"label": "Peak bloom",
			"value": "April – May (sample)"
		},
		{
			"label": "Second flush",
			"value": "August – September (sparse rebloom)"
		}
	],
	"terraces": [
		{
			"title": "Heritage Zone",
			"description": "The core conservation area where century-plus stumps are rehabilitated; foot traffic is restricted for observation and research."
		},
		{
			"title": "Corridor Zone",
			"description": "Over 600 metres of wisteria corridor winding through the garden — the main flower walk and photography scene, reaching 90% canopy coverage at peak."
		},
		{
			"title": "Flower Valley Zone",
			"description": "A sunken valley planted with mixed wisteria varieties to extend the viewing window, suited for strolling and family activities."
		},
		{
			"title": "Nursery Zone",
			"description": "The propagation and acclimatisation base supplying plants and hosting horticulture education; not open to the public."
		}
	],
	"hero": {
		"image": "images/vineyard-hero.jpg",
		"imageAlt": "Wisteria-lined garden path (stock photo)"
	}
};
var visit$2 = {
	"pageTitle": "Garden Experiences",
	"eyebrow": "02 / Experiences",
	"title": "Come when\nthe flowers are out.",
	"intro": "The experiences below are fictional samples used to demonstrate content structure; prices, capacity and dates are deliberately not configured.",
	"note": "Demo note: this static site has no booking or form backend, so nothing is submitted, stored or sent.",
	"experiences": [
		{
			"id": "flower-tour",
			"title": "Bloom-Season Tour (sample)",
			"duration": "About 90 minutes (sample)",
			"description": "A horticulturist leads a walk through the Corridor Zone and Flower Valley, explaining wisteria species, growth habits, and bloom management.",
			"includes": [
				"Expert garden commentary",
				"Wisteria species field guide",
				"Photo spot recommendations"
			],
			"image": "images/visit-hero.jpg",
			"imageAlt": "guided bloom walk (stock photo)"
		},
		{
			"id": "night-wisteria",
			"title": "Night Wisteria Walk (sample)",
			"duration": "Evening to night (sample)",
			"description": "The corridor lights up and wisteria reveals another face after dark — night tours paired with ambient sound and floral light art.",
			"includes": [
				"Illuminated corridor walk",
				"Night-time guided commentary",
				"Limited drinks (sample)"
			],
			"image": "images/story-kawachi.jpg",
			"imageAlt": "night wisteria sea (stock photo)"
		},
		{
			"id": "family-garden",
			"title": "Family Gardening Class (sample)",
			"duration": "About 2 hours (sample)",
			"description": "Children try wisteria cuttings, potting, and plant identification in the Nursery Zone, then take home a small wisteria seedling they planted.",
			"includes": [
				"Cutting starter kit",
				"Horticulture mentor guidance",
				"Take home a wisteria seedling (sample)"
			],
			"image": "images/story-act2.jpg",
			"imageAlt": "family vine training (stock photo)"
		},
		{
			"id": "photo-experience",
			"title": "Photo Walk (sample)",
			"duration": "Self-guided (sample)",
			"description": "Recommended shooting spots and check-in markers set throughout during peak bloom. Tripod rental and professional photo sessions available by reservation.",
			"includes": [
				"Photo spot map",
				"Tripod rental (sample)",
				"Professional session (extra)"
			],
			"image": "images/story-act3.jpg",
			"imageAlt": "photo spot under the vines (stock photo)"
		},
		{
			"id": "wisteria-tea",
			"title": "Wisteria Tea Ceremony (sample)",
			"duration": "About 60 minutes (sample)",
			"description": "A Chinese-style tea seating at the corridor's end, with wisteria-inspired flower teas and seasonal confections for a slow moment.",
			"includes": [
				"Flower tea tasting (sample)",
				"Seasonal tea pastries",
				"Floral keepsake (sample)"
			],
			"image": "images/story-act1.jpg",
			"imageAlt": "wisteria tea setting racemes (stock photo)"
		}
	],
	"hero": {
		"image": "images/visit-hero.jpg",
		"imageAlt": "Wisteria pergola walkway (stock photo)"
	}
};
var booking$2 = {
	"pageTitle": "Bloom Booking",
	"eyebrow": "05 / Bloom Booking",
	"title": "Book a visit",
	"description": "Bloom-season visits require advance booking. The address, phone number and email below are obvious placeholders.",
	"addressLabel": "Address (sample)",
	"phoneLabel": "Phone (sample)",
	"hoursLabel": "Opening hours (sample)",
	"hours": [
		{
			"label": "Peak bloom (Apr–May)",
			"value": "9:00 – 21:00 (sample)"
		},
		{
			"label": "Regular days",
			"value": "9:00 – 17:30 (sample)"
		},
		{
			"label": "Monday",
			"value": "Closed for care (sample)"
		}
	],
	"note": "This is a demo page: contact details are placeholders and do not form a real booking channel or business promise. Best viewing period is generally mid-April to early May, subject to weather."
};
var faq$2 = {
	"title": "Before you come",
	"items": [
		{
			"question": "How many years before wisteria flowers?",
			"answer": "From cutting to first bloom typically takes 3–5 years; grafted plants may flower in 2–3 years. Our heritage vines bloomed for the first time after three years of root cultivation. Bloom management demands patience — which is why we offer long-term care services."
		},
		{
			"question": "How long does the bloom last?",
			"answer": "A single raceme lasts about 10–15 days; the full corridor viewing period is typically 3–4 weeks. Some varieties produce a sparse second flush in August–September, but volume is far below spring. Exact timing varies with climate and variety."
		},
		{
			"question": "Is the garden wheelchair accessible?",
			"answer": "Main corridor paths are about 1.8 m wide and wheelchair-friendly; the Flower Valley has some steps and slopes — flat shoes are recommended. Night sessions have dim lighting; visitors with mobility challenges should bring an escort."
		},
		{
			"question": "Can I adopt a wisteria vine?",
			"answer": "Wisteria Garden runs corporate and family vine adoption programmes in the Nursery Zone (sample). Adopters receive a nameplate, regular care reports, and priority bloom-season access. Details are announced seasonally."
		},
		{
			"question": "How do we start a corporate or courtyard project?",
			"answer": "Email us the site size, light conditions, and your vision. Our horticulturist will schedule a site visit and return a design proposal. Courtyard projects typically take 2–4 weeks; public-space projects need 1–3 months for planning."
		}
	]
};
var contact$2 = {
	"eyebrow": "LET'S MEET UNDER THE VINES",
	"title": "Come when\nthe flowers are out.",
	"description": "Write and tell us when you would like to come and how many of you there are. This demo has no booking system and the address is an example.",
	"emailLabel": "Send an email",
	"placeholder": "Contact email not configured",
	"note": "This site presents the fictional brand Wisteria 紫藤花园 as a demo. All business data, experiences, opening hours and contact details are placeholder examples, not real business information."
};
var ui$2 = {
	"menu": "Open menu",
	"closeMenu": "Close menu",
	"viewProject": "View project",
	"projectLabel": "Sample project",
	"closeProject": "Close project detail",
	"deliverables": "This project includes",
	"skip": "Skip to main content",
	"backTop": "Back to top",
	"navigation": "Main navigation",
	"categories": "Project types",
	"language": "Choose language",
	"home": "Home",
	"allProjects": "All projects",
	"backProjects": "Back to projects",
	"notFound": "Project not found",
	"projectIntro": "About this project",
	"languageCurrent": "Current language",
	"experienceDuration": "Duration",
	"experienceIncludes": "Includes",
	"vineyardFacts": "Garden at a glance",
	"storyTimeline": "Garden timeline (sample)",
	"demoLabel": "Demo content",
	"wineVintage": "Completed",
	"wineRegion": "Location",
	"wineStyle": "Type",
	"wineNotes": "Project notes (sample)"
};
var meta$2 = {
	"title": "Wisteria 紫藤花园 · Cultural tourism and wisteria corridors",
	"description": "A fictional demo brand: the multi-page website of Wisteria Garden, with garden story, services, project cases, garden experiences and bloom-season booking."
};
var en_US_default = {
	brand: brand$2,
	nav: nav$2,
	hero: hero$2,
	services: services$2,
	work: work$2,
	process: process$2,
	about: about$2,
	story: story$2,
	vineyard: vineyard$2,
	visit: visit$2,
	booking: booking$2,
	faq: faq$2,
	contact: contact$2,
	ui: ui$2,
	meta: meta$2
};
//#endregion
//#region src/content/locales/ko-KR.json
var ko_KR_exports = /* @__PURE__ */ __exportAll({
	about: () => about$1,
	booking: () => booking$1,
	brand: () => brand$1,
	contact: () => contact$1,
	default: () => ko_KR_default,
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
	"name": "등나무 정원",
	"english": "WISTERIA",
	"mark": "藤",
	"descriptor": "문화관광 · 원예 · 등꽃 터널",
	"copyright": "Wisteria 등나무 정원 (가상 데모 브랜드)"
};
var nav$1 = [
	{
		"label": "홈",
		"href": "#top",
		"page": "home"
	},
	{
		"label": "정원 이야기",
		"href": "#story",
		"page": "story"
	},
	{
		"label": "정원 · 개화기",
		"href": "#vineyard",
		"page": "vineyard"
	},
	{
		"label": "관람 체험",
		"href": "#visit",
		"page": "visit"
	},
	{
		"label": "예약 · 문의",
		"href": "#contact",
		"page": "contact"
	},
	{
		"label": "프로젝트 사례",
		"href": "#work",
		"page": "projects"
	}
];
var hero$1 = {
	"eyebrow": "문화관광 · 원예 · 등꽃 터널",
	"logo": "Wisteria",
	"display": "Draped in light.",
	"cap": ["숨 쉬는 등꽃 터널은, 수령 수백 년의 오래된 덩굴에서 시작됩니다.", "재배 · 디자인 · 문화관광 — 등나무를 도시의 삶으로 다시 데려옵니다."],
	"visitLabel": "개화기 예약",
	"title": ["늘어져 빛이 되다", "Draped in light"],
	"description": "등나무 정원은 수령 수백 년의 오래된 덩굴을 중심에 둔 문화관광·원예 공간입니다. 산야에서 되찾아온 오래된 그루, 직접 세운 긴 회랑, 3년간 뿌리를 기른 뒤 처음 맞이한 개화까지—꽃송이들이 머리 위로 쏟아지고, 바람이 불면 회랑 전체가 바다처럼 출렁입니다.",
	"primary": "개화기 예약",
	"secondary": "정원 둘러보기",
	"image": "images/canopy-poster.svg",
	"imageAlt": "등꽃 터널의 밤 풍경 일러스트 (데모 소재)",
	"caption": "꽃송이들이 늘어 회랑을 이루고, 빛은 그 끝에서 당신을 기다립니다.",
	"scrollHint": "스크롤로 거닐기",
	"soundLabel": "배경 소리 전환",
	"loading": "등꽃 터널이 피어나는 중"
};
var services$1 = {
	"eyebrow": "01 / 등나무 비즈니스",
	"title": "한 그루의 오래된 덩굴에서\n보랏빛 꽃바다까지.",
	"intro": "등나무의 전 생애주기에 걸쳐 재배, 디자인, 문화관광 운영, 장기 관리를 제공합니다. 아래는 데모용 서비스 영역입니다.",
	"items": [
		{
			"id": "vine-cultivation",
			"title": "노목 재배 (예시)",
			"description": "산야에서 되찾아온 수령 100년의 등나무 노목을 묘목 기지에서 활착·수형·순화하여, 이식이 가능한 우산형 꽃 수관(화개)의 노목으로 점차 길러냅니다.",
			"tags": [
				"노목 순화",
				"3년간 뿌리 기르기",
				"예시"
			]
		},
		{
			"id": "garden-design",
			"title": "가든 디자인 (예시)",
			"description": "마당, 옥상, 회랑 또는 외벽 공간에 맞춰 등나무 넝쿨 계획과 화가(花架) 구조를 맞춤 설계하고, 미관·하중·후기 관리를 함께 고려합니다.",
			"tags": [
				"공간 계획",
				"구조 안전",
				"예시"
			]
		},
		{
			"id": "flower-tourism",
			"title": "개화기 문화관광 (예시)",
			"description": "만개 시기에 맞춰 정원 개방, 야간 조명 투어, 테마 마켓, 안내 동선을 기획해 등꽃 터널을 목적지형 관광 체험으로 만듭니다.",
			"tags": [
				"만개 운영",
				"테마 해설 투어",
				"예시"
			]
		},
		{
			"id": "maintenance",
			"title": "원예 관리 (예시)",
			"description": "등나무의 사계절 전정, 시비, 병해충 방제, 지주 보수를 제공해 덩굴을 건강하게 유지하고 꽃량을 안정시키며 관상 수명을 늘립니다.",
			"tags": [
				"사계절 관리",
				"꽃량 보장",
				"예시"
			]
		},
		{
			"id": "cultural-products",
			"title": "등나무 문화상품 (예시)",
			"description": "등나무에서 영감을 받아 플라워 설치, 프리저브드 제품, 테마 다도(茶席), 시각 콘텐츠를 개발해 등나무를 일상과 도시 공간으로 옮깁니다.",
			"tags": [
				"플라워 설치",
				"콘텐츠 제작",
				"예시"
			]
		}
	]
};
var work$1 = {
	"eyebrow": "02 / 프로젝트 사례",
	"title": "화가에서\n꽃바다로의 실천.",
	"intro": "아래는 가상 데모 사례로, 프로젝트 목록 페이지와 상세 페이지의 구조를 보여주기 위한 것이며 실제 프로젝트·데이터·협업을 나타내지 않습니다.",
	"allLabel": "전체",
	"pageTitle": "프로젝트 사례",
	"items": [
		{
			"id": "urban-pergola",
			"name": "도시 등꽃 터널",
			"category": "공공 공간",
			"summary": "도시 공원 안에 120m 길이의 등꽃 터널을 조성해, 세 계절에는 꽃을, 네 계절에는 풍경을 담습니다.",
			"image": "images/project-urban.jpg",
			"imageAlt": "도시 등꽃 터널 (스톡 사진)",
			"detail": "데모 프로젝트: 기존 산책로 위에 경량 강구조를 설계하고 다화성 등나무와 일본 등나무를 혼식하여, 3년 후 형태가 잡히면 봄철 꽃송이 덮는 비율이 85%에 달합니다. 실제 프로젝트에서는 실제 길이, 품종, 활착 데이터를 채워 넣으세요.",
			"deliverables": [
				"터널 구조 계획",
				"넝쿨 유인 및 전정 안내",
				"3년 관리 계획 (예시)"
			],
			"vintage": "2023 (예시)",
			"region": "도시 공원 (예시)",
			"notes": [
				"강구조 + 방부목 (예시)",
				"다화성 등나무 · 일본 등나무 혼식 (예시)",
				"봄 만개 · 여름 짙은 그늘 (예시)"
			]
		},
		{
			"id": "private-courtyard",
			"name": "개인 마당의 등나무",
			"category": "마당 정원",
			"summary": "단독 주택의 입구 화가와 마당 등나무 경관을 설계해 아늑한 감상 공간을 만듭니다.",
			"image": "images/project-courtyard.jpg",
			"imageAlt": "하얀 담장의 등나무 (스톡 사진)",
			"detail": "데모 프로젝트: 마당의 담장을 넝쿨 면으로 활용하고 소형 화가를 더해, 왜성 등나무 품종을 선별해 4m 이내로 크기를 제어합니다. 실제 프로젝트로 교체할 때는 실제 품종·면적·수형을 입력하세요.",
			"deliverables": [
				"마당 등나무 설계안",
				"묘목 공급 및 식재",
				"첫해 관리 안내 (예시)"
			],
			"vintage": "2024 (예시)",
			"region": "개인 마당 (예시)",
			"notes": [
				"왜성 등나무 · 수형 제어 (예시)",
				"담장 넝쿨 + 화가 조합 (예시)",
				"개화기 4–5월 (예시)"
			]
		},
		{
			"id": "flower-valley",
			"name": "문화관광 꽃골짜기",
			"category": "문화관광 운영",
			"summary": "계곡 관광지에 천 그루의 등나무 골짜기를 만들어, 개화기 관광을 핵심으로 하는 목적지로 운영합니다.",
			"image": "images/project-valley.jpg",
			"imageAlt": "늘어진 등꽃 골짜기 (스톡 사진)",
			"detail": "데모 프로젝트: 폐경된 다랑이 지형을 활용해 구역별로 등나무 꽃바다를 심고, 산책로·전망대·임시 마켓 공간을 곁들입니다. 생산량은 가상 데이터이므로 페이지 어디에도 수확량으로 표기하지 않습니다.",
			"deliverables": [
				"꽃골짜기 종합 계획",
				"개화기 행사 기획 (예시)",
				"부대 인프라 제안"
			],
			"vintage": "2022 (예시)",
			"region": "계곡 관광지 (예시)",
			"notes": [
				"천 그루 등나무 연접 식재 (예시)",
				"개화기 투어 + 야간관람 (예시)",
				"연간 방문객 예상 5만 명 (예시)"
			]
		},
		{
			"id": "art-installation",
			"name": "등나무 예술 설치",
			"category": "예술 설치",
			"summary": "살아 있는 등나무와 금속 조각을 결합해, 자라나는 공공 아트워크를 만듭니다.",
			"image": "images/project-installation.jpg",
			"imageAlt": "등나무 예술 꽃목걸이 (스톡 사진)",
			"detail": "데모 프로젝트: 스테인리스 골격으로 폭포 형태를 구현하고 등나무가 구조를 따라 자라게 유도해, 시간이 흐를수록 작품 자체가 변합니다. 실제 협업에서는 작가·크기·생육 관리를 보완해야 합니다.",
			"deliverables": [
				"설치 구조 설계",
				"등나무 식재 및 유인 계획",
				"연간 유지 계획 (예시)"
			],
			"vintage": "2024 (예시)",
			"region": "상업 광장 (예시)",
			"notes": [
				"스테인리스 골격 + 산 등나무 (예시)",
				"사계절 외관 변화 (예시)",
				"조명 연계 야간 감상 (예시)"
			]
		},
		{
			"id": "vertical-garden",
			"name": "옥상·외벽 수직 등나무",
			"category": "수직 녹화",
			"summary": "건물 옥상과 외벽에 수직 등나무 시스템을 만들어, 도시에 그늘과 녹음을 더합니다.",
			"image": "images/project-vertical.jpg",
			"imageAlt": "외벽 등꽃 커튼 (스톡 사진)",
			"detail": "데모 프로젝트: 건물 구조 하중에 맞춰 화분조와 유인 강철망을 설계하고, 내건성이면서 뿌리가 얕은 등나무 품종을 선정해 건물 외벽의 계절별 꽃 커튼을 구현합니다.",
			"deliverables": [
				"하중 평가 협업",
				"수직 녹화 시스템 설계",
				"관수 및 관리 계획 (예시)"
			],
			"vintage": "2025 (예시)",
			"region": "도시 건물 (예시)",
			"notes": [
				"화분조 + 강철 유인 (예시)",
				"내건성 등나무 품계 (예시)",
				"여름 차양·에너지 절약 (예시)"
			]
		}
	]
};
var process$1 = {
	"eyebrow": "03 / 한 그루에서 바다까지",
	"title": "여섯 단계로, 등나무를 숲처럼 피웁니다.",
	"items": [
		{
			"title": "품종 선택·육묘",
			"description": "현장 여건에 따라 등나무 품종을 선택하고, 산야에서 되찾거나 기지에서 육묘해 종원의 순수성과 묘목의 건전함을 확보합니다."
		},
		{
			"title": "지가 설치·넝쿨 유인",
			"description": "화가 구조를 설계·설치하고 초기 식재와 유인을 마쳐, 주요 덩굴이 예정된 방향으로 타올라 자라게 합니다."
		},
		{
			"title": "덩굴 육성·수형",
			"description": "지속적인 전정과 유인 결속으로 우산형 또는 회랑형 수관 골격을 기르고, 안정된 화가 덮임 형태를 만듭니다."
		},
		{
			"title": "유화·양화",
			"description": "과학적인 수분·시비 관리로 질소·인·칼륨 비율을 조절하고, 전정으로 개화를 촉진해 꽃송이 밀도와 개화기를 안정시킵니다."
		},
		{
			"title": "만개 운영",
			"description": "개화기 개방 계획을 세우고 안내·촬영·마켓 등 부대 행사를 배정해, 만개 시기를 문화관광 체험으로 전환합니다."
		},
		{
			"title": "장기 관리",
			"description": "개화 후 전정, 겨울 정원 정비, 병해충 방제와 토양 개량으로 이듬해 꽃량이 줄지 않고 덩굴이 건강하도록 돕습니다."
		}
	]
};
var about$1 = {
	"eyebrow": "04 / 정원 이야기",
	"title": "먼저 오래된 덩굴이 있어야,\n정원이 있습니다.",
	"description": "등나무 정원은 가상의 데모 브랜드입니다. 산야에서 되찾아온 수령 100년의 노목에서 출발해 첫 회랑을 세우고, 3년간 뿌리를 길러 처음 개화를 맞았며, 점차 걸어서 거닐 수 있는 등꽃 바다로 확장해 왔습니다. 우리는 하나의 회랑이 공간의 결을 바꿀 수 있다고 믿기에, 모든 것을 덩굴에서 시작합니다.",
	"principles": [
		"먼저 덩굴을 돌보고, 그 다음 꽃을 말하자",
		"데이터는 사실대로 표기하고, 영예와 규모를 지어내지 않는다",
		"정원을 열어 사람들이 들어오게 하지, 울타리 너머로 보게 하지 않는다"
	]
};
var story$1 = {
	"pageTitle": "정원 이야기",
	"eyebrow": "OUR STORY · 데모 브랜드",
	"lead": "등나무 정원은 하룻밤에 지어지지 않았습니다. 산야의 등나무 씨앗 하나에서 시작해 지가 설치·넝쿨 유인, 3년간의 뿌리 기르기를 거쳐 첫 개화, 꽃바다에 이르렀고, 오늘날 도시로 뻗어 나가고 있습니다.",
	"timeline": [
		{
			"year": "2015",
			"title": "씨앗 하나: 산야에서 되찾은 노목",
			"description": "예시 연도: 산지에서 등나무 노목을 옮겨와 경사지에 육묘 기지를 내고, 순화와 뿌리 기르기를 시작했습니다.",
			"image": "images/story-act1.jpg",
			"imageAlt": "등꽃 송이 클로즈업 (스톡 사진)"
		},
		{
			"year": "2017",
			"title": "가지·넝쿨 유인: 첫 회랑",
			"description": "현지의 목재로 12m 등꽃 터널을 세우고 주요 덩굴을 지가에 올려 초기 유인을 마쳐, 수형의 기초를 닦았습니다.",
			"image": "images/story-act2.jpg",
			"imageAlt": "노목 넝쿨을 지가에 유인 (스톡 사진)"
		},
		{
			"year": "2020",
			"title": "덩굴 수형: 3년간의 전정과 뿌리 기르기",
			"description": "3년 연속 겨울 전정과 결속을 거쳐 노목이 우산형 꽃 수관 골격을 이루고, 뿌리가 안정되어 지가를 뒤덮었습니다.",
			"image": "images/story-act4.jpg",
			"imageAlt": "회랑 구조 형태 완성 (스톡 사진)"
		},
		{
			"year": "2021",
			"title": "첫 개화: 터널의 실루엣",
			"description": "노목이 처음 피워 열 대여섯 송이가 터널 아래로 늘었습니다—수량은 적었지만 방향을 확인했고, 등나무 정원은 처음 형태를 갖추었습니다.",
			"image": "images/story-act3.jpg",
			"imageAlt": "첫 개화의 늘어진 꽃송이 (스톡 사진)"
		},
		{
			"year": "2023",
			"title": "꽃이 바다가 되다: 정원 확장",
			"description": "육묘 기지가 천 그루 규모로 확장되고, 정원은 하나의 회랑에서 걸어서 거닐 수 있는 등꽃 바다로 넓어져 방문객을 맞기 시작했습니다.",
			"image": "images/story-kawachi.jpg",
			"imageAlt": "꽃바다 터널 만개 (스톡 사진)"
		},
		{
			"year": "2025",
			"title": "도시로: 디자인과 운영을 전하다",
			"description": "등나무 정원은 가든 디자인과 문화관광 운영을 외부를 위해 전하기 시작하고, 등나무를 도시의 마당·옥상·공공 공간으로 들입니다.",
			"image": "images/project-urban.jpg",
			"imageAlt": "도시에서 꽃 아래 거니는 사람들 (스톡 사진)"
		}
	],
	"quote": "등나무가 피는 몇 주간, 회랑 아래에서는 말이 필요 없습니다. 바람이 지나면 보랏빛 전부가 살며시 흔들리니, 마치 바다가 숨을 쉬는 듯합니다.",
	"signature": "—— 가상 창업자의 데모 어록",
	"hero": {
		"image": "images/story-hero.jpg",
		"imageAlt": "등꽃 터널 입구 산책로 (스톡 사진)"
	},
	"acts": [
		{
			"image": "images/story-act2.jpg",
			"imageAlt": "등나무 노목이 지가에 오르는 모습 (스톡 사진)",
			"title": "노목 한 그루, 낯선 흙에 뿌리를 박다",
			"body": "처음에는 그저 산에서 옮겨온 노목 한 그루였습니다—굵고 거친 뿌리, 비틀린 가지, 피울 기미는 보이지 않았죠. 우리는 가장 간단한 지가를 만들고 첫해 물을 주며, 낯선 흙에 천천히 뿌리내리기를 기다렸습니다."
		},
		{
			"image": "images/story-act4.jpg",
			"imageAlt": "등나무 회랑 산책로 (스톡 사진)",
			"title": "12m 회랑, 전정을 배우다",
			"body": "둘째 해, 지가는 12m 길이의 회랑으로 바뀌었고 노목의 주요 덩굴이 마침내 끝까지 닿았습니다. 우리는 전정을 배우기 시작했습니다: 골격이 될 옆가지는 남기고, 도장지(세러지)는 잘라 꽃눈을 촉진하는 일이었죠. 이 손길은 셋째 해 첫 개화 이후에야 비로소 진짜로 배웠습니다."
		},
		{
			"image": "images/story-act3.jpg",
			"imageAlt": "늘어진 등꽃 송이 클로즈업 (스톡 사진)",
			"title": "첫 개화, 회랑 아래서 고개를 들다",
			"body": "첫 개화는 열 대여섯 송이에 불과해, 드문드문 머리 위에 걸렸습니다. 그러나 회랑 아래 서서 고개를 든 그 순간, 우리는 이 일이 계속할 가치가 있음을 알았습니다. 노목은 되살아났고, 회랑은 그림자를 얻었습니다."
		},
		{
			"image": "images/project-urban.jpg",
			"imageAlt": "꽃 아래 관람하는 사람들 (스톡 사진)",
			"title": "꽃이 바다가 되어, 도시로 향하다",
			"body": "이후는 확장이었습니다: 육묘 기지에 새 묘목이 수천 그루 늘고, 정원은 12m 회랑에서 수백 미터 꽃골짜기로 뻗어 나갔습니다. 우리는 꽃을 보러 오는 이를 맞기 시작하고, 등나무를 도시의 마당·옥상·공원으로 데려가기 시작했습니다—등나무가 더 이상 산야에서만 자라지 않도록요."
		}
	],
	"quoteBg": {
		"image": "images/story-act1.jpg",
		"imageAlt": "부드러운 빛의 등꽃 송이 (스톡 사진)"
	}
};
var vineyard$1 = {
	"pageTitle": "정원과 개화기",
	"eyebrow": "01 / 정원과 개화기",
	"title": "구역, 개화기\n그리고 등나무 아카이브.",
	"intro": "아래 수치는 데모 자리표시자로, 정원 페이지가 담을 수 있는 내용을 설명하기 위한 것이며 실제 경영 지표를 나타내지 않습니다.",
	"facts": [
		{
			"label": "면적",
			"value": "예시 45무(畝)"
		},
		{
			"label": "노목 수",
			"value": "예시 120그루"
		},
		{
			"label": "회랑 총연장",
			"value": "예시 680m"
		},
		{
			"label": "연 방문객",
			"value": "예시 8만 명 (가상)"
		},
		{
			"label": "만개 시기",
			"value": "4월 – 5월 (예시)"
		},
		{
			"label": "두 번째 개화",
			"value": "8월 – 9월 (소량 재개화)"
		}
	],
	"terraces": [
		{
			"title": "노목 구역",
			"description": "정원의 핵심 보호 구역으로, 수령 100년 이상의 노목이 여기서 뿌리를 기르고 세를 회복하며, 인원을 제한해 관상과 연구를 위주로 합니다."
		},
		{
			"title": "회랑 구역",
			"description": "600m가 넘는 등꽃 터널이 정원을 구불구불 가로지르며, 주된 감상 산책로이자 촬영 명소로, 만개 시 꽃송이 덮임이 90%에 달할 수 있습니다."
		},
		{
			"title": "꽃골짜기 구역",
			"description": "지형을 활용해 만든 하강식 골짜기로, 다품종 혼식으로 관상 기간을 늘렸으며 산책과 가족 활동에 적합합니다."
		},
		{
			"title": "육묘 구역",
			"description": "등나무 묘목 육성과 순화 기지로, 외부 묘목 공급과 원예 교육 기능을 담당하며, 일반에 공개하지 않습니다."
		}
	],
	"hero": {
		"image": "images/vineyard-hero.jpg",
		"imageAlt": "등나무가 양옆을 에운 오솔길 (스톡 사진)"
	}
};
var visit$1 = {
	"pageTitle": "관람 체험",
	"eyebrow": "02 / 관람 체험",
	"title": "꽃이 필 때\n안으로 들어오세요.",
	"intro": "아래 체험은 가상 예시로 콘텐츠 구조를 시연하기 위한 것이며, 가격·정원·일정은 모두 설정되지 않았습니다.",
	"note": "데모 안내: 본 사이트에는 예약이나 폼 백엔드가 없어, 클릭해도 어떤 정보도 제출·저장·전송되지 않습니다.",
	"experiences": [
		{
			"id": "flower-tour",
			"title": "개화기 투어 (예시)",
			"duration": "약 90분 (예시)",
			"description": "원예사의 인솔로 회랑 구역과 꽃골짜기 구역을 거닐며, 등나무 품종 식별·생육 습성·개화기 관리 지식을 해설합니다.",
			"includes": [
				"전문 원예 해설",
				"등나무 품종 안내 소책자",
				"촬영 스팟 추천"
			],
			"image": "images/visit-hero.jpg",
			"imageAlt": "개화기 투어 산책로 (스톡 사진)"
		},
		{
			"id": "night-wisteria",
			"title": "등나무 야간관람 (예시)",
			"duration": "저녁부터 야간 (예시)",
			"description": "회랑에 조명이 켜지면 등나무는 빛 아래 또 다른 얼굴을 드러냅니다. 야간 투어는 배경 음악과 꽃 조형 라이팅과 어우러집니다.",
			"includes": [
				"조명 회랑 산책",
				"야간 해설",
				"한정 음료 (예시)"
			],
			"image": "images/story-kawachi.jpg",
			"imageAlt": "등나무 꽃바다 야간관람 (스톡 사진)"
		},
		{
			"id": "family-garden",
			"title": "가족 원예 교실 (예시)",
			"duration": "약 2시간 (예시)",
			"description": "아이와 함께 등나무 꺾꽂이·분갈이·식물 인지를 체험하고, 육묘 구역에서 직접 작은 등나무 한 그루를 심어 집으로 가져갑니다.",
			"includes": [
				"꺾꽂이 체험 키트",
				"원예 지도사의 안내",
				"등나무 묘목 한 분 증정 (예시)"
			],
			"image": "images/story-act2.jpg",
			"imageAlt": "가족 원예 넝쿨 유인 (스톡 사진)"
		},
		{
			"id": "photo-experience",
			"title": "포토 스팟 (예시)",
			"duration": "자유 관람 (예시)",
			"description": "만개 시기에 여러 추천 스팟과 포토존을 마련하고, 삼각대 대여와 전문 사진가의 동행 촬영 서비스(예약 필요)를 제공합니다.",
			"includes": [
				"추천 스팟 안내도",
				"삼각대 대여 (예시)",
				"동행 촬영 서비스 (별도 요금)"
			],
			"image": "images/story-act3.jpg",
			"imageAlt": "꽃 아래 촬영 스팟 (스톡 사진)"
		},
		{
			"id": "wisteria-tea",
			"title": "등나무 다석(茶席) (예시)",
			"duration": "약 60분 (예시)",
			"description": "회랑 끝에 중화식 다석을 마련하고, 등나무에서 영감받은 꽃차와 계절 다과를 곁들여 느린 시간을 즐깁니다.",
			"includes": [
				"꽃차 시음 (예시)",
				"제철 다과",
				"플라워 소품 (예시)"
			],
			"image": "images/story-act1.jpg",
			"imageAlt": "등나무 다석의 꽃송이 (스톡 사진)"
		}
	],
	"hero": {
		"image": "images/visit-hero.jpg",
		"imageAlt": "등나무 지가 산책로 (스톡 사진)"
	}
};
var booking$1 = {
	"pageTitle": "개화기 예약",
	"eyebrow": "05 / 개화기 예약",
	"title": "꽃놀이 예약",
	"description": "개화기 개방은 사전 예약이 필요합니다. 아래 주소·전화·이메일은 모두 분명한 예시값입니다.",
	"addressLabel": "주소 (예시)",
	"phoneLabel": "전화 (예시)",
	"hoursLabel": "예시 운영 시간",
	"hours": [
		{
			"label": "만개기 (4–5월)",
			"value": "9:00 — 21:00 (예시)"
		},
		{
			"label": "평일",
			"value": "9:00 — 17:30 (예시)"
		},
		{
			"label": "월요일",
			"value": "휴원·정원 관리 (예시)"
		}
	],
	"note": "본 페이지는 데모 콘텐츠로, 연락처 정보는 모두 자리표시자이며 실제 예약 창구 혹은 경영 약속을 구성하지 않습니다. 최적 감상 시기는 통상 4월 중순부터 5월 상순이며, 구체적으로는 그해의 날씨가 기준입니다."
};
var faq$1 = {
	"title": "오시기 전, 궁금하실 수 있는 것",
	"items": [
		{
			"question": "등나무를 심으면 몇 년 만에 피나요?",
			"answer": "꺾꽂이 묘목으로는 첫 개화까지 보통 3–5년, 접목 묘목은 2–3년까지 앞당겨질 수 있습니다. 등나무 정원의 노목은 3년간 뿌리를 기른 뒤에야 처음 만개했습니다. 개화기 관리에는 인내가 필요하며, 이것이 우리가 장기 관리 서비스를 하는 이유입니다."
		},
		{
			"question": "등나무 개화기는 얼마나 지속되나요?",
			"answer": "한 송이의 개화기는 약 10–15일, 회랑 전체의 만개 감상 기간은 통상 3–4주입니다. 일부 품종은 8–9월에 소량 재개화(두 번째 꽃)하지만, 꽃량은 봄에 크게 미치지 못합니다. 정확한 만개 시기는 기후와 품종에 따라 다릅니다."
		},
		{
			"question": "정원이 배리어프리인가요?",
			"answer": "회랑 구역의 주 통로는 폭이 약 1.8m로 휠체어 다닐 수 있으며, 꽃골짜기 구역에는 일부 계단과 경사가 있어 평평한 신발을 권합니다. 야간회차의 조명은 어두운 편이라, 거동이 불편하신 분은 동반인을 모시기를 권합니다."
		},
		{
			"question": "등나무 한 그루를 입양할 수 있나요?",
			"answer": "등나무 정원은 육묘 구역에 기업 또는 가족 입양 계획(예시)을 두고 있습니다. 입양자에게는 명패, 정기 관리 보고서, 만개기 우선 관람권이 제공됩니다. 구체적 방안은 그해의 공고에 따릅니다."
		},
		{
			"question": "기업 또는 마당 협업은 어떻게 시작하나요?",
			"answer": "이메일로 부지 크기, 채광 조건, 기대 효과를 알려주시면 원예사를 파견해 현장 답사 후 설계안을 회신합니다. 마당 프로젝트는 통상 2–4주에 안을 나오고, 공공 공간 프로젝트는 1–3개월의 계획 기간이 필요합니다."
		}
	]
};
var contact$1 = {
	"eyebrow": "LET'S MEET UNDER THE VINES",
	"title": "꽃이 필 때\n한 번 만나요.",
	"description": "편지로 오시는 시기와 인원수를 알려주세요. 데모 사이트에는 예약 시스템이 없으며, 이메일 주소는 예시입니다.",
	"emailLabel": "이메일로 연락",
	"placeholder": "연락 이메일 설정 예정",
	"note": "본 사이트는 가상 브랜드 'Wisteria 등나무 정원'의 데모 사이트로, 모든 경영 데이터·체험 항목·운영 시간·연락처는 자리표시자 예시이며 실제 경영 정보를 구성하지 않습니다."
};
var ui$1 = {
	"menu": "메뉴 열기",
	"closeMenu": "메뉴 닫기",
	"viewProject": "사례 보기",
	"projectLabel": "데모 사례",
	"closeProject": "사례 상세 닫기",
	"deliverables": "이 사례에 포함된 것",
	"skip": "본문으로 건너뛰기",
	"backTop": "맨 위로",
	"navigation": "주요 내비게이션",
	"categories": "사례 유형",
	"language": "언어 선택",
	"home": "홈",
	"allProjects": "모든 사례 보기",
	"backProjects": "사례 목록으로",
	"notFound": "이 사례를 찾을 수 없습니다",
	"projectIntro": "이 사례에 대하여",
	"languageCurrent": "현재 언어",
	"experienceDuration": "권장 소요 시간",
	"experienceIncludes": "포함 항목",
	"vineyardFacts": "정원 한눈에",
	"storyTimeline": "정원 연표 (예시)",
	"demoLabel": "데모 콘텐츠",
	"wineVintage": "완성 연도",
	"wineRegion": "프로젝트 위치",
	"wineStyle": "유형",
	"wineNotes": "프로젝트 설명 (예시)"
};
var meta$1 = {
	"title": "Wisteria 등나무 정원 · 문화관광 원예와 등꽃 터널",
	"description": "가상 데모 브랜드: 등나무 정원 다페이지 공식 사이트로 정원 이야기, 등나무 비즈니스, 프로젝트 사례, 관람 체험, 개화기 예약 정보를 담습니다."
};
var ko_KR_default = {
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
	"name": "紫藤花园",
	"english": "WISTERIA",
	"mark": "紫",
	"descriptor": "文旅 · 园艺 · 花廊",
	"copyright": "Wisteria 紫藤花园（虚构演示品牌）"
};
var nav = [
	{
		"label": "首页",
		"href": "#top",
		"page": "home"
	},
	{
		"label": "花园故事",
		"href": "#story",
		"page": "story"
	},
	{
		"label": "园区花期",
		"href": "#vineyard",
		"page": "vineyard"
	},
	{
		"label": "园区体验",
		"href": "#visit",
		"page": "visit"
	},
	{
		"label": "预约联系",
		"href": "#contact",
		"page": "contact"
	},
	{
		"label": "项目案例",
		"href": "#work",
		"page": "projects"
	}
];
var hero = {
	"eyebrow": "文旅 · 园艺 · 花廊",
	"logo": "Wisteria",
	"display": "Draped in light.",
	"cap": ["一片会呼吸的紫藤花廊，从百年老藤开始。", "培育 · 设计 · 文旅 —— 让紫藤回到城市生活。"],
	"visitLabel": "预约花期",
	"title": ["垂落成光", "Draped in light"],
	"description": "紫藤花园是一座以百年老藤为核心的文旅园艺空间。从山野寻回的老桩、亲手搭建的长廊、三年养根后第一次盛放——花穗自头顶倾泻而下，风过时整条花廊像海。",
	"primary": "预约花期",
	"secondary": "看看园区",
	"image": "images/canopy-poster.svg",
	"imageAlt": "紫藤花廊夜色插画（演示素材）",
	"caption": "花穗垂落成廊，光在尽头等你。",
	"scrollHint": "向下漫游",
	"soundLabel": "切换环境音",
	"loading": "花廊正在盛开"
};
var services = {
	"eyebrow": "01 / 紫藤业务体系",
	"title": "从一株老藤到\n一片紫色花海。",
	"intro": "围绕紫藤的全生命周期提供培育、设计、文旅运营与长期养护服务。以下为演示业务板块。",
	"items": [
		{
			"id": "vine-cultivation",
			"title": "老藤培育（示例）",
			"description": "从山野寻回百年紫藤老桩，在育苗基地完成定根、养冠与驯化，逐步培育出适合移植的伞状花盖老藤。",
			"tags": [
				"老桩驯化",
				"养根三年",
				"示例"
			]
		},
		{
			"id": "garden-design",
			"title": "花园设计（示例）",
			"description": "根据庭院、屋顶、长廊或立面空间，定制紫藤攀援方案与花架结构，兼顾美学、承重与后期养护需求。",
			"tags": [
				"空间规划",
				"结构安全",
				"示例"
			]
		},
		{
			"id": "flower-tourism",
			"title": "花期文旅（示例）",
			"description": "围绕盛花期策划园区开放、夜游灯光、主题市集与导览线路，将紫藤花廊打造为目的地文旅体验。",
			"tags": [
				"盛放运营",
				"主题导览",
				"示例"
			]
		},
		{
			"id": "maintenance",
			"title": "园艺养护（示例）",
			"description": "提供紫藤四季修剪、施肥、病虫害防治与支架维护，确保藤体健康、花量稳定，延长观赏寿命。",
			"tags": [
				"四季管理",
				"花量保障",
				"示例"
			]
		},
		{
			"id": "cultural-products",
			"title": "紫藤文创（示例）",
			"description": "以紫藤为灵感开发花艺装置、干花制品、主题茶席与视觉内容，让紫藤走进日常与城市空间。",
			"tags": [
				"花艺装置",
				"内容创作",
				"示例"
			]
		}
	]
};
var work = {
	"eyebrow": "02 / 项目案例",
	"title": "从花架到\n花海的实践。",
	"intro": "以下为虚构演示案例，用于展示项目集合页与详情页结构，不代表真实项目、数据或合作。",
	"allLabel": "全部",
	"pageTitle": "项目案例",
	"items": [
		{
			"id": "urban-pergola",
			"name": "城市紫藤长廊",
			"category": "公共空间",
			"summary": "在城市公园内搭建 120 米紫藤长廊，三季有花、四季有景。",
			"image": "images/project-urban.jpg",
			"imageAlt": "城市紫藤长廊（图库实拍）",
			"detail": "演示项目：在原有步道上方设计轻型钢架，引种多花紫藤与日本紫藤混植，三年成型后春季花穗覆盖率达 85%。真实项目请补充实际长度、品种与成活数据。",
			"deliverables": [
				"长廊结构方案",
				"引藤与修剪指导",
				"三年养护计划（示例）"
			],
			"vintage": "2023（示例）",
			"region": "城市公园（示例）",
			"notes": [
				"钢架 + 防腐木（示例）",
				"多花紫藤 · 日本紫藤混植（示例）",
				"春季盛放 · 夏季浓荫（示例）"
			]
		},
		{
			"id": "private-courtyard",
			"name": "私家庭院紫藤",
			"category": "庭院花园",
			"summary": "为独栋住宅设计入口花架与庭院紫藤景墙，打造私密赏花空间。",
			"image": "images/project-courtyard.jpg",
			"imageAlt": "庭院白墙紫藤（图库实拍）",
			"detail": "演示项目：利用庭院围墙做攀援面，搭配小型花架，选用矮生紫藤品种控制在 4 米以内。替换为真实项目时请填写实际品种、面积与造型。",
			"deliverables": [
				"庭院紫藤设计方案",
				"苗木供应与定植",
				"首年养护指导（示例）"
			],
			"vintage": "2024（示例）",
			"region": "私家庭院（示例）",
			"notes": [
				"矮生紫藤 · 控制体量（示例）",
				"围墙攀援 + 花架组合（示例）",
				"花期 4–5 月（示例）"
			]
		},
		{
			"id": "flower-valley",
			"name": "文旅花谷",
			"category": "文旅运营",
			"summary": "在山谷景区打造千株紫藤花谷，以花期文旅为核心运营目的地。",
			"image": "images/project-valley.jpg",
			"imageAlt": "垂挂紫藤花谷（图库实拍）",
			"detail": "演示项目：利用废弃梯田地形，分区种植紫藤花海，配套步道、观景台与临时市集空间。产量在页面里从不标注，因为这是虚构数据。",
			"deliverables": [
				"花谷整体规划",
				"花期活动策划（示例）",
				"配套基础设施建议"
			],
			"vintage": "2022（示例）",
			"region": "山谷景区（示例）",
			"notes": [
				"千株紫藤连片种植（示例）",
				"花期导览 + 夜游（示例）",
				"年接待预估 5 万人次（示例）"
			]
		},
		{
			"id": "art-installation",
			"name": "紫藤艺术装置",
			"category": "艺术装置",
			"summary": "将活体紫藤与金属雕塑结合，打造生长型公共艺术作品。",
			"image": "images/project-installation.jpg",
			"imageAlt": "紫藤艺术花串（图库实拍）",
			"detail": "演示项目：以不锈钢骨架模拟瀑布形态，引导紫藤沿结构生长，随时间推移作品本身在变化。真实合作需补充艺术家、尺寸与存活管理。",
			"deliverables": [
				"装置结构设计",
				"紫藤定植与引导方案",
				"年度维护计划（示例）"
			],
			"vintage": "2024（示例）",
			"region": "商业广场（示例）",
			"notes": [
				"不锈钢骨架 + 活体紫藤（示例）",
				"四季外观变化（示例）",
				"配合灯光夜间观赏（示例）"
			]
		},
		{
			"id": "vertical-garden",
			"name": "屋顶立面垂直紫藤",
			"category": "垂直绿化",
			"summary": "在建筑屋顶和立面搭建垂直紫藤系统，为城市降温增绿。",
			"image": "images/project-vertical.jpg",
			"imageAlt": "立面紫藤花幕（图库实拍）",
			"detail": "演示项目：结合建筑结构荷载设计种植槽与牵引钢丝网，选用耐旱、根系浅的紫藤品系，实现建筑外立面的季节性花幕。",
			"deliverables": [
				"荷载评估配合",
				"垂直绿化系统设计",
				"灌溉与养护方案（示例）"
			],
			"vintage": "2025（示例）",
			"region": "城市建筑（示例）",
			"notes": [
				"种植槽 + 钢丝牵引（示例）",
				"耐旱紫藤品系（示例）",
				"夏季遮阳节能（示例）"
			]
		}
	]
};
var process = {
	"eyebrow": "03 / 从一株藤到一片海",
	"title": "六步，让紫藤成片盛放。",
	"items": [
		{
			"title": "选种育苗",
			"description": "根据场地条件选择紫藤品种，从山野寻回或基地育苗，确保种源纯正、苗株健壮。"
		},
		{
			"title": "搭架引藤",
			"description": "设计并搭建花架结构，完成定植与初始牵引，让主藤沿预定方向攀爬生长。"
		},
		{
			"title": "养藤定型",
			"description": "通过持续修剪与绑缚，培养伞状或廊状树冠骨架，形成稳定的花架覆盖形态。"
		},
		{
			"title": "催花养花",
			"description": "科学水肥管理，调控氮磷钾比例，配合修剪促花，确保花穗密度与花期稳定。"
		},
		{
			"title": "盛放运营",
			"description": "制定花期开放方案，安排导览、摄影、市集等配套活动，将盛放期转化为文旅体验。"
		},
		{
			"title": "长期养护",
			"description": "花后修剪、冬季清园、病虫害防治与土壤改良，确保来年花量不减、藤体健康。"
		}
	]
};
var about = {
	"eyebrow": "04 / 花园故事",
	"title": "先有一棵老藤，\n才有一座花园。",
	"description": "紫藤花园是一个虚构的演示品牌：从山野寻回的百年老桩出发，搭起第一道花廊，三年养根后第一次盛放，再一步步扩展成可漫步的紫藤花海。我们相信一片花廊能改变一个空间的气质，所以一切从藤开始。",
	"principles": [
		"先照顾藤，再谈花",
		"数据如实标注，不编造荣誉与规模",
		"把花园打开让人走进来，而不是隔着围栏看"
	]
};
var story = {
	"pageTitle": "花园故事",
	"eyebrow": "OUR STORY · 演示品牌",
	"lead": "紫藤花园不是一夜之间建成的。它从一粒山野里的紫藤种子开始，经过搭架引藤、三年养根，才有了第一次花开、成片花海，直到今天走向城市。",
	"timeline": [
		{
			"year": "2015",
			"title": "一粒种子：山野寻回老桩",
			"description": "示例年份：从山区移回紫藤老桩，在坡地上辟出育苗基地，开始驯化与养根。",
			"image": "images/story-act1.jpg",
			"imageAlt": "紫藤花串特写（图库实拍）"
		},
		{
			"year": "2017",
			"title": "搭架引藤：第一道长廊",
			"description": "用本地木料搭起十二米紫藤长廊，完成主藤上架与初步牵引，为造型打基础。",
			"image": "images/story-act2.jpg",
			"imageAlt": "老桩引藤上棚（图库实拍）"
		},
		{
			"year": "2020",
			"title": "养藤定型：三年修剪养根",
			"description": "经过连续三年冬季修剪与绑缚，老藤形成伞状花盖骨架，根系稳固覆盖廊架。",
			"image": "images/story-act4.jpg",
			"imageAlt": "长廊结构成型（图库实拍）"
		},
		{
			"year": "2021",
			"title": "第一次花开：花廊初现",
			"description": "老藤首花，十几穗花垂落廊下——量不大但确认了方向，紫藤花园有了最初的模样。",
			"image": "images/story-act3.jpg",
			"imageAlt": "首花花穗垂落（图库实拍）"
		},
		{
			"year": "2023",
			"title": "花开成海：园区扩展",
			"description": "育苗基地扩至千株规模，园区从一道长廊扩展为可漫步的紫藤花海，开始接待访客。",
			"image": "images/story-kawachi.jpg",
			"imageAlt": "花海隧道盛放（图库实拍）"
		},
		{
			"year": "2025",
			"title": "走向城市：输出设计与运营",
			"description": "紫藤花园开始输出花园设计与文旅运营，让紫藤走进城市庭院、屋顶与公共空间。",
			"image": "images/project-urban.jpg",
			"imageAlt": "城市花下赏游（图库实拍）"
		}
	],
	"quote": "紫藤开花的那几周，花廊下不需要说话；风过去，整片紫色轻轻摇，像大海在呼吸。",
	"signature": "—— 虚构创始人的演示语录",
	"hero": {
		"image": "images/story-hero.jpg",
		"imageAlt": "紫藤花廊入口步道（图库实拍）"
	},
	"acts": [
		{
			"image": "images/story-act2.jpg",
			"imageAlt": "紫藤老桩攀上棚架（图库实拍）",
			"title": "一粒老桩，扎进陌生的土",
			"body": "最初只是一株从山里移回的老桩——根盘粗粝、枝干虬曲，看不出会开花的迹象。我们给它搭了最简单的架子，浇了第一年的水，等它慢慢在陌生的土里扎下根。"
		},
		{
			"image": "images/story-act4.jpg",
			"imageAlt": "紫藤长廊步道（图库实拍）",
			"title": "十二米长廊，学着修剪",
			"body": "第二年，架子换成了一条十二米的长廊，老藤的主蔓终于爬到了尽头。我们开始学着修剪：留下哪些侧枝做骨架、剪掉哪些徒长枝促花芽。这些手艺是在第三年第一次开花之后才真正学会的。"
		},
		{
			"image": "images/story-act3.jpg",
			"imageAlt": "紫藤花串垂落特写（图库实拍）",
			"title": "第一次花开，廊下抬头",
			"body": "第一次花开只有十几穗，稀稀拉拉挂在头顶。但站在廊下抬头看的那一刻，我们知道这件事值得继续做下去。老藤活了过来，花廊有了影子。"
		},
		{
			"image": "images/project-urban.jpg",
			"imageAlt": "花下赏游的人群（图库实拍）",
			"title": "花开成海，走进城市",
			"body": "之后是扩展：育苗基地里多了上千株小苗，园区从十二米长廊铺到了几百米花谷。我们开始接待来赏花的人，开始把紫藤带到城市的庭院、屋顶和公园里——让紫藤不再只长在山野里。"
		}
	],
	"quoteBg": {
		"image": "images/story-act1.jpg",
		"imageAlt": "柔光紫藤花串（图库实拍）"
	}
};
var vineyard = {
	"pageTitle": "园区与花期",
	"eyebrow": "01 / 园区与花期",
	"title": "分区、花期\n与紫藤档案。",
	"intro": "下面的数字是演示占位，用来说明园区页面能承载什么内容，不代表真实经营指标。",
	"facts": [
		{
			"label": "占地面积",
			"value": "示例 45 亩"
		},
		{
			"label": "老藤数量",
			"value": "示例 120 株"
		},
		{
			"label": "长廊总长",
			"value": "示例 680 米"
		},
		{
			"label": "年接待量",
			"value": "示例 8 万人次（虚构）"
		},
		{
			"label": "盛花期",
			"value": "4 月 – 5 月（示例）"
		},
		{
			"label": "二季花",
			"value": "8 月 – 9 月（少量复花）"
		}
	],
	"terraces": [
		{
			"title": "老藤区",
			"description": "园区核心保护区，百年以上老桩在此养根复壮，限制人流，以观赏与研究为主。"
		},
		{
			"title": "长廊区",
			"description": "六百多米紫藤长廊蜿蜒穿过园区，是主要的赏花步道与摄影场景，盛花期花穗覆盖率可达 90%。"
		},
		{
			"title": "花谷区",
			"description": "利用地形打造的下沉式花谷，多品种混植延长观赏期，适合漫步与亲子活动。"
		},
		{
			"title": "育苗区",
			"description": "紫藤苗木培育与驯化基地，承担对外供应苗木与园艺教学功能，不对公众开放。"
		}
	],
	"hero": {
		"image": "images/vineyard-hero.jpg",
		"imageAlt": "紫藤夹道小径（图库实拍）"
	}
};
var visit = {
	"pageTitle": "园区体验",
	"eyebrow": "02 / 园区体验",
	"title": "在花开的时候\n走进来。",
	"intro": "以下体验为虚构示例，用于演示内容结构；价格、名额与档期均未配置。",
	"note": "演示说明：本站没有预订或表单后端，点击不会提交、保存或发送任何信息。",
	"experiences": [
		{
			"id": "flower-tour",
			"title": "花期导览（示例）",
			"duration": "约 90 分钟（示例）",
			"description": "由园艺师带队走过长廊区与花谷区，讲解紫藤品种辨识、生长习性与花期管理知识。",
			"includes": [
				"专业园艺讲解",
				"紫藤品种科普手册",
				"摄影机位推荐"
			],
			"image": "images/visit-hero.jpg",
			"imageAlt": "花期导览步道（图库实拍）"
		},
		{
			"id": "night-wisteria",
			"title": "夜游紫藤（示例）",
			"duration": "傍晚至夜间（示例）",
			"description": "花廊亮起灯光，紫藤在光下呈现另一面。夜间导览配合环境音乐与花艺光影。",
			"includes": [
				"灯光花廊漫步",
				"夜间讲解",
				"限定饮品（示例）"
			],
			"image": "images/story-kawachi.jpg",
			"imageAlt": "夜游紫藤花海（图库实拍）"
		},
		{
			"id": "family-garden",
			"title": "亲子园艺课（示例）",
			"duration": "约 2 小时（示例）",
			"description": "带孩子体验紫藤扦插、盆栽制作与植物认知，在育苗区动手种下一棵小紫藤带回家。",
			"includes": [
				"扦插体验材料包",
				"园艺导师指导",
				"带走一盆紫藤苗（示例）"
			],
			"image": "images/story-act2.jpg",
			"imageAlt": "亲子园艺引藤（图库实拍）"
		},
		{
			"id": "photo-experience",
			"title": "摄影打卡（示例）",
			"duration": "自由游览（示例）",
			"description": "盛花期设多个推荐机位与打卡点，提供三脚架租赁与专业摄影师跟拍服务（需预约）。",
			"includes": [
				"推荐机位导览图",
				"三脚架租赁（示例）",
				"跟拍服务（另计）"
			],
			"image": "images/story-act3.jpg",
			"imageAlt": "花下摄影机位（图库实拍）"
		},
		{
			"id": "wisteria-tea",
			"title": "紫藤茶席（示例）",
			"duration": "约 60 分钟（示例）",
			"description": "在花廊尽头布置中式茶席，以紫藤为灵感搭配花茶与时令茶点，享受慢时光。",
			"includes": [
				"花茶品鉴（示例）",
				"时令茶点",
				"花艺小物（示例）"
			],
			"image": "images/story-act1.jpg",
			"imageAlt": "紫藤茶席花串（图库实拍）"
		}
	],
	"hero": {
		"image": "images/visit-hero.jpg",
		"imageAlt": "紫藤棚架步道（图库实拍）"
	}
};
var booking = {
	"pageTitle": "花期预约",
	"eyebrow": "05 / 花期预约",
	"title": "预约赏花",
	"description": "花期开放需提前预约。下面的地址、电话与邮箱都是明显的示例值。",
	"addressLabel": "地址（示例）",
	"phoneLabel": "电话（示例）",
	"hoursLabel": "示例开放时间",
	"hours": [
		{
			"label": "盛花期（4–5 月）",
			"value": "9:00 — 21:00（示例）"
		},
		{
			"label": "平日",
			"value": "9:00 — 17:30（示例）"
		},
		{
			"label": "周一",
			"value": "闭园养护（示例）"
		}
	],
	"note": "本页为演示内容，联系信息均为占位，不构成真实的预约渠道或经营承诺。最佳观赏期一般为 4 月中旬至 5 月上旬，具体以当年天气为准。"
};
var faq = {
	"title": "来之前，你可能想问",
	"items": [
		{
			"question": "紫藤种下去几年能开花？",
			"answer": "从扦插苗到第一次开花通常需要 3–5 年，嫁接苗可能提前至 2–3 年。紫藤花园的老藤经过三年养根后才首次盛放。花期管理需要耐心，这也是我们做长期养护服务的原因。"
		},
		{
			"question": "紫藤花期持续多久？",
			"answer": "单穗花期约 10–15 天，整片花廊的盛放观赏期通常为 3–4 周。部分品种在 8–9 月会少量复花（二季花），但花量远不及春季。具体盛放时间因气候与品种而异。"
		},
		{
			"question": "园区是否无障碍？",
			"answer": "长廊区主通道宽度约 1.8 米，轮椅可通行；花谷区有部分台阶与坡道，建议穿平底鞋。夜游场次灯光较暗，行动不便者建议有人陪同。"
		},
		{
			"question": "能否认养一棵紫藤？",
			"answer": "紫藤花园在育苗区设有企业或家庭认养计划（示例）。认养者可获铭牌、定期养护报告与盛花期优先参观权。具体方案以当年公告为准。"
		},
		{
			"question": "企业或庭院合作怎么开始？",
			"answer": "可以通过邮件告诉我们场地大小、光照条件与预期效果，我们会安排园艺师现场勘察后出具方案。庭院项目通常 2–4 周出方案，公共空间项目需 1–3 个月规划期。"
		}
	]
};
var contact = {
	"eyebrow": "LET'S MEET UNDER THE VINES",
	"title": "在花开的时候\n见一面。",
	"description": "写信告诉我们你想来的时间与人数。演示站点没有预订系统，邮件地址为示例。",
	"emailLabel": "通过邮件联系",
	"placeholder": "联系邮箱待配置",
	"note": "本站为虚构品牌「Wisteria 紫藤花园」的演示站点，所有经营数据、体验项目、开放时间与联系方式均为占位示例，不构成真实经营信息。"
};
var ui = {
	"menu": "打开导航",
	"closeMenu": "关闭导航",
	"viewProject": "查看案例",
	"projectLabel": "演示案例",
	"closeProject": "关闭案例详情",
	"deliverables": "这个案例包含",
	"skip": "跳到主要内容",
	"backTop": "回到顶部",
	"navigation": "主要导航",
	"categories": "案例类型",
	"language": "选择语言",
	"home": "首页",
	"allProjects": "查看全部案例",
	"backProjects": "返回案例列表",
	"notFound": "未找到这个案例",
	"projectIntro": "关于这个案例",
	"languageCurrent": "当前语言",
	"experienceDuration": "建议时长",
	"experienceIncludes": "包含",
	"vineyardFacts": "园区速览",
	"storyTimeline": "花园大事记（示例）",
	"demoLabel": "演示内容",
	"wineVintage": "完成年份",
	"wineRegion": "项目地点",
	"wineStyle": "类型",
	"wineNotes": "项目说明（示例）"
};
var meta = {
	"title": "Wisteria 紫藤花园 · 文旅园艺与紫藤花廊",
	"description": "虚构演示品牌：紫藤花园多页官网，包含花园故事、紫藤业务、项目案例、园区体验与花期预约信息。"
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
	locales: [
		{
			"code": "zh-CN",
			"label": "简体中文",
			"prefix": "zh"
		},
		{
			"code": "en-US",
			"label": "English",
			"prefix": "en"
		},
		{
			"code": "ko-KR",
			"label": "한국어",
			"prefix": "ko"
		}
	]
};
var business_default = {
	email: "hello@wisteria-garden.example",
	phone: "+00 000 0000 000",
	address: "示例市示例区花藤路 0 号（虚构地址，仅作演示）"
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
		"path": "projects/",
		"component": "ProjectsPage",
		"title": "work.pageTitle"
	},
	{
		"id": "project",
		"path": "projects/{id}/",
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
	"./locales/ko-KR.json": ko_KR_exports,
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
function valueNoiseTiledY(x, y, period, seed = 7) {
	const xi = Math.floor(x);
	const yi = Math.floor(y);
	const xf = x - xi;
	const yf = y - yi;
	const u = xf * xf * (3 - 2 * xf);
	const v = yf * yf * (3 - 2 * yf);
	const y0 = (yi % period + period) % period;
	const y1 = (y0 + 1) % period;
	const a = hash2(xi, y0, seed);
	const b = hash2(xi + 1, y0, seed);
	const c = hash2(xi, y1, seed);
	const d = hash2(xi + 1, y1, seed);
	return lerp(lerp(a, b, u), lerp(c, d, u), v);
}
function fbmTiledY(x, y, period, seed = 7) {
	let total = 0;
	let amplitude = .5;
	let frequency = 1;
	for (let octave = 0; octave < 4; octave += 1) {
		total += valueNoiseTiledY(x * frequency, y * frequency, Math.max(1, Math.round(period * frequency)), seed + octave * 31) * amplitude;
		amplitude *= .5;
		frequency *= 2;
	}
	return total / .9375;
}
var OMEGA = 2 * Math.PI / 132;
function floorY(u, z) {
	const across = 1 - .86 * Math.pow(clamp(Math.abs(u), 0, 1.25), 1.25);
	const swell = .1 * Math.sin(z * OMEGA * 3 + u * 1.7) + .06 * Math.sin(z * OMEGA - u);
	return -(.74 * across + swell);
}
var pathY = (z) => floorY(0, z) + .3;
var pathX = (z) => .17 * Math.sin(z * OMEGA * 2) + .07 * Math.sin(z * OMEGA + 1.3);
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
	const random = rng(20261222);
	const sstep = (a, b, x) => {
		const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
		return t * t * (3 - 2 * t);
	};
	for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
		const nx = x / width * 6;
		const ny = y / height * 6;
		const field = fbmTiledY(nx, ny, 6, 21);
		const lanes = fbmTiledY(nx * .55 + 4.2, ny * .5, 3, 5);
		const across = x / width - .5;
		const flowerProb = .42 + .58 * sstep(.436, .644, field);
		const darkProb = .1 + .45 * sstep(.42, .28, field);
		const archProb = sstep(.48, .58, lanes) * sstep(.4, .14, Math.abs(across));
		let pool = -1;
		if (random() < archProb) pool = 1;
		else if (random() < flowerProb) pool = 0;
		else if (random() < darkProb) pool = 2;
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
var BACK = 10;
var ENTRY_Z = 22;
var HALF_WIDTH = 15;
var HEIGHT = 9;
var CEILING_HANG = 6;
var FOG_NEAR = 10;
var FOG_FAR = 86;
var SCALE_TO_PIXELS = 1.02;
var WHEEL_TRAVEL = .028;
var CAMERA_SMOOTH = .3;
var IDLE_CRAWL = .15;
var VERT = `${`#define HEIGHT ${HEIGHT.toFixed(1)}
#define DEPTH ${132 .toFixed(1)}
#define BACK ${BACK.toFixed(1)}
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
  // Endless fly-through: wrap every point around the camera in DEPTH-sized
   // tiles. The path functions share the same period, so the wrapped world
   // looks identical cycle after cycle and forward travel never ends.
   // 无限穿越：每点相对相机按 DEPTH 为单位回绕；路径函数同周期，
   // 循环间无缝，前行永不停止。
  p.z = uCamPos.z - (mod(uCamPos.z - p.z + BACK, DEPTH) - BACK);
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
var POINT_VERT = `precision mediump float;
#define DEPTH ${132 .toFixed(1)}
#define BACK ${BACK.toFixed(1)}
attribute vec3 aPos;
attribute vec2 aMisc;
uniform mat4 uProj;
uniform mat4 uView;
uniform vec3 uCamPos;
uniform float uTime;
uniform float uDustSize;
uniform float uViewportScale;
varying vec2 vSeed;
varying float vFade;
void main() {
  vec3 p = aPos;
  // Dust shares the canopy's wrap band so the motes stay endless too.
  // 尘埃与花廊共用回绕带，同样无限延伸。
  p.z = uCamPos.z - (mod(uCamPos.z - p.z + BACK, DEPTH) - BACK);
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
		const forward = ty / height * 132;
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
		pos[i * 3 + 2] = -(ENTRY_Z + random() * 132);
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
		const cloud = buildCloud(terrain, reducedMotion ? 13e3 : 84e3);
		const dust = buildDust(reducedMotion ? 360 : 1100);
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
			easedPhase: 0,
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
			if (pageMode) state.scrollRange = 1e3;
			else state.scrollRange = 116 / WHEEL_TRAVEL;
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
			state.scrollRaw += delta;
		}
		const WHEEL_LINE = 33;
		function wheelPixels(event) {
			if (event.deltaMode === 1) return event.deltaY * WHEEL_LINE;
			if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
			return event.deltaY;
		}
		function update(dt) {
			state.driftEase = lerp(state.driftEase, state.autoScroll, clamp(dt * 2.5, 0, 1));
			if (!reducedMotion && state.driftEase > .001) state.scrollRaw += state.driftEase * (IDLE_CRAWL / 116 * state.scrollRange) * dt;
			const target = state.scrollRaw / state.scrollRange;
			const previous = state.easedPhase;
			state.easedPhase += (target - state.easedPhase) * (1 - Math.pow(1 - CAMERA_SMOOTH, clamp(dt * 60, .2, 4)));
			let diff = state.easedPhase - previous;
			state.velocity = lerp(state.velocity, Math.abs(diff) * state.scrollRange / 220, clamp(dt * 8, 0, 1));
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
			const forward = 8 + (state.easedPhase % 1 + 1) % 1 * 116;
			const tile = Math.floor(state.easedPhase);
			const z = -(ENTRY_Z + forward) - tile * 132;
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
			gl.uniform3fv(u.uCamPos, eye);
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
				gl.uniform1f(u.uOffset, Math.sin(state.time * .05 + i) * .06 + (state.easedPhase % 1 + 1) % 1 * .2);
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
			advanceScroll(wheelPixels(event));
		};
		let touchY = null;
		const onTouchStart = (event) => {
			if (event.touches.length === 1) touchY = event.touches[0].clientY;
		};
		const onTouchMove = (event) => {
			if (event.touches.length !== 1 || touchY === null) return;
			event.preventDefault();
			const y = event.touches[0].clientY;
			advanceScroll((touchY - y) * 6);
			touchY = y;
			state.mouse.x = event.touches[0].clientX / window.innerWidth;
			state.mouse.y = 1 - event.touches[0].clientY / window.innerHeight;
		};
		const onTouchEnd = () => {
			touchY = null;
		};
		const onKeyDown = (event) => {
			if (pageMode) return;
			if (event.key === "ArrowDown" || event.key === "PageDown") advanceScroll(300);
			else if (event.key === "ArrowUp" || event.key === "PageUp") advanceScroll(-300);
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
			/* @__PURE__ */ jsxs("div", {
				className: "canopy-loader",
				"data-hidden": revealed ? "yes" : "no",
				"aria-hidden": revealed ? "true" : "false",
				role: "status",
				children: [/* @__PURE__ */ jsx("span", {
					className: "canopy-loader__mark",
					"aria-hidden": "true",
					children: /* @__PURE__ */ jsxs("svg", {
						viewBox: "0 0 44 78",
						children: [
							/* @__PURE__ */ jsx("circle", {
								cx: "22",
								cy: "11",
								r: "9"
							}),
							/* @__PURE__ */ jsx("circle", {
								cx: "22",
								cy: "31",
								r: "7.5"
							}),
							/* @__PURE__ */ jsx("circle", {
								cx: "22",
								cy: "49",
								r: "5.5"
							}),
							/* @__PURE__ */ jsx("circle", {
								cx: "22",
								cy: "63",
								r: "3.6"
							}),
							/* @__PURE__ */ jsx("circle", {
								cx: "22",
								cy: "73",
								r: "2.2"
							})
						]
					})
				}), /* @__PURE__ */ jsx("p", {
					className: "canopy-loader__text",
					children: site.hero.loading
				})]
			}),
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
					children: site.work.items.filter((item) => filter === site.work.allLabel || item.category === filter).map((item, index) => /* @__PURE__ */ jsx("article", {
						className: "project",
						"data-reveal": "",
						style: { "--reveal-delay": `${index % 2 * 120}ms` },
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
//#region src/components/PageHero.tsx
function PageHero({ eyebrow, title, lead, image, imageAlt, tall = false }) {
	return /* @__PURE__ */ jsxs("section", {
		className: tall ? "page-hero story-hero" : "page-hero",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "page-hero__media",
				"data-parallax": "",
				children: /* @__PURE__ */ jsx("img", {
					className: "page-hero__img",
					src: asset(image),
					alt: imageAlt,
					decoding: "async"
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "page-hero__scrim",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "page-hero__inner",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "eyebrow",
						children: eyebrow
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "page-hero__title",
						children: title
					}),
					lead && /* @__PURE__ */ jsx("p", {
						className: "page-hero__lead",
						children: lead
					})
				]
			})
		]
	});
}
//#endregion
//#region src/pages/ProjectsPage.tsx
function ProjectsPage() {
	const heroItem = site.work.items.find((item) => item.id === "flower-valley") ?? site.work.items[0];
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		eyebrow: site.work.eyebrow,
		title: site.work.pageTitle,
		lead: site.work.intro,
		image: heroItem.image,
		imageAlt: heroItem.imageAlt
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
				alt: project.imageAlt,
				"data-reveal": ""
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "detail-body",
				"data-reveal": "",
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
			children: [/* @__PURE__ */ jsxs("div", {
				"data-reveal": "",
				children: [/* @__PURE__ */ jsx("p", {
					className: "eyebrow",
					children: site.about.eyebrow
				}), /* @__PURE__ */ jsx("h2", { children: site.about.title })]
			}), /* @__PURE__ */ jsxs("div", {
				"data-reveal": "",
				style: { ["--reveal-delay"]: "120ms" },
				children: [/* @__PURE__ */ jsx("p", {
					className: "about-description",
					children: site.about.description
				}), /* @__PURE__ */ jsx("ul", { children: site.about.principles.map((value, i) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsxs("span", { children: ["0", i + 1] }), value] }, value)) })]
			})]
		})
	});
}
//#endregion
//#region src/pages/StoryPage.tsx
function startPetals(canvas) {
	const host = canvas.parentElement;
	const ctx = canvas.getContext("2d");
	if (!host || !ctx) return () => {};
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	const colors = [
		["#b7a6d6", "#e7d9f4"],
		["#c99ab0", "#efd6e6"],
		["#d9cdec", "#f4eefb"]
	];
	let w = 0;
	let h = 0;
	let petals = [];
	const spawn = (init) => ({
		x: Math.random() * w,
		y: init ? Math.random() * h : -20 - Math.random() * h * .5,
		r: 4 + Math.random() * 7,
		vy: 18 + Math.random() * 26,
		vx: (Math.random() - .5) * 10,
		sway: Math.random() * Math.PI * 2,
		swayAmp: 8 + Math.random() * 16,
		rot: Math.random() * Math.PI,
		vr: (Math.random() - .5) * 1.6,
		c: colors[Math.floor(Math.random() * colors.length)]
	});
	const resize = () => {
		w = host.clientWidth;
		h = host.clientHeight;
		canvas.width = Math.max(1, w * dpr);
		canvas.height = Math.max(1, h * dpr);
		canvas.style.width = `${w}px`;
		canvas.style.height = `${h}px`;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	};
	resize();
	petals = Array.from({ length: 16 }, () => spawn(true));
	let raf = 0;
	let last = performance.now();
	const frame = (now) => {
		const dt = Math.min((now - last) / 1e3, .05);
		last = now;
		ctx.clearRect(0, 0, w, h);
		for (const p of petals) {
			p.sway += dt;
			p.y += p.vy * dt;
			p.x += Math.sin(p.sway) * p.swayAmp * dt + p.vx * dt;
			p.rot += p.vr * dt;
			if (p.y - p.r > h) {
				Object.assign(p, spawn(false));
				continue;
			}
			ctx.save();
			ctx.globalAlpha = .8;
			ctx.translate(p.x, p.y);
			ctx.rotate(p.rot);
			const g = ctx.createLinearGradient(0, -p.r, 0, p.r);
			g.addColorStop(0, p.c[1]);
			g.addColorStop(1, p.c[0]);
			ctx.fillStyle = g;
			ctx.beginPath();
			ctx.ellipse(0, 0, p.r * .6, p.r, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		}
		raf = requestAnimationFrame(frame);
	};
	raf = requestAnimationFrame(frame);
	window.addEventListener("resize", resize);
	return () => {
		cancelAnimationFrame(raf);
		window.removeEventListener("resize", resize);
	};
}
function StoryPage() {
	const vineRef = useRef(null);
	const pathRef = useRef(null);
	const petalsRef = useRef(null);
	useEffect(() => {
		if (typeof window === "undefined") return;
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const vine = vineRef.current;
		const path = pathRef.current;
		const svg = path ? path.ownerSVGElement : null;
		let len = 0;
		if (path) {
			const svgH = svg ? svg.getBoundingClientRect().height : 0;
			len = Math.max(path.getTotalLength(), svgH * 1.3, 1);
			path.style.strokeDasharray = String(len);
		}
		const drawVine = () => {
			if (!vine || !path) return;
			if (reduced) {
				path.style.strokeDashoffset = "0";
				vine.classList.add("is-drawn");
				return;
			}
			const r = vine.getBoundingClientRect();
			const vh = window.innerHeight;
			const start = vh * .85;
			const end = vh * .2;
			let p = (start - r.top) / (start - end);
			if (r.bottom <= vh) p = 1;
			p = Math.max(0, Math.min(1, p));
			path.style.strokeDashoffset = String(len * (1 - p));
			if (p > .12) vine.classList.add("is-drawn");
		};
		drawVine();
		window.addEventListener("scroll", drawVine, { passive: true });
		window.addEventListener("resize", drawVine);
		let io = null;
		const nodes = vine ? Array.from(vine.querySelectorAll(".story-node")) : [];
		if (!reduced && typeof IntersectionObserver !== "undefined") {
			io = new IntersectionObserver((entries) => {
				for (const entry of entries) if (entry.isIntersecting) {
					entry.target.classList.add("is-bloom");
					io?.unobserve(entry.target);
				}
			}, { threshold: .4 });
			nodes.forEach((n) => io?.observe(n));
		} else nodes.forEach((n) => n.classList.add("is-bloom"));
		const canvas = petalsRef.current;
		const stopPetals = canvas && !reduced ? startPetals(canvas) : () => {};
		return () => {
			window.removeEventListener("scroll", drawVine);
			window.removeEventListener("resize", drawVine);
			io?.disconnect();
			stopPetals();
		};
	}, []);
	const delay = (i) => ({ "--reveal-delay": `${i * 90}ms` });
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		tall: true,
		eyebrow: site.story.eyebrow,
		title: site.story.pageTitle,
		lead: site.story.lead,
		image: site.story.hero.image,
		imageAlt: site.story.hero.imageAlt
	}), /* @__PURE__ */ jsxs("div", {
		className: "page-flow",
		children: [
			/* @__PURE__ */ jsx("section", {
				className: "container story-acts",
				"aria-label": site.story.pageTitle,
				children: site.story.acts.map((act, i) => /* @__PURE__ */ jsxs("article", {
					className: "story-act",
					"data-reveal": "",
					style: delay(i),
					children: [/* @__PURE__ */ jsx("div", {
						className: "story-act__media sb-media",
						children: /* @__PURE__ */ jsx("img", {
							src: asset(act.image),
							alt: act.imageAlt,
							loading: "lazy"
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "story-act__text",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "story-act__index",
								children: String(i + 1).padStart(2, "0")
							}),
							/* @__PURE__ */ jsx("h3", { children: act.title }),
							/* @__PURE__ */ jsx("p", { children: act.body })
						]
					})]
				}, act.title))
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "container section tint-band",
				style: { borderRadius: "var(--radius-xl)" },
				children: [/* @__PURE__ */ jsx("h2", {
					className: "story-subheading",
					"data-reveal": "",
					children: site.ui.storyTimeline
				}), /* @__PURE__ */ jsxs("div", {
					className: "story-vine",
					ref: vineRef,
					children: [/* @__PURE__ */ jsx("svg", {
						className: "story-vine__svg",
						viewBox: "0 0 40 1000",
						preserveAspectRatio: "none",
						"aria-hidden": "true",
						children: /* @__PURE__ */ jsx("path", {
							ref: pathRef,
							className: "story-vine__path",
							vectorEffect: "non-scaling-stroke",
							d: "M20 0 C 42 140, -2 300, 20 460 S 44 760, 20 1000"
						})
					}), /* @__PURE__ */ jsx("ol", {
						className: "story-vine__list",
						children: site.story.timeline.map((entry, i) => /* @__PURE__ */ jsxs("li", {
							className: "story-node",
							"data-reveal": "",
							style: delay(i),
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "story-node__dot",
									children: /* @__PURE__ */ jsx("img", {
										src: asset(entry.image),
										alt: entry.imageAlt,
										loading: "lazy"
									})
								}),
								/* @__PURE__ */ jsx("p", {
									className: "story-node__year",
									children: entry.year
								}),
								/* @__PURE__ */ jsx("h3", { children: entry.title }),
								/* @__PURE__ */ jsx("p", { children: entry.description })
							]
						}, entry.year))
					})]
				})]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "container",
				children: /* @__PURE__ */ jsxs("div", {
					className: "story-quote-visual",
					"data-reveal": "",
					children: [
						/* @__PURE__ */ jsx("img", {
							className: "story-quote-visual__bg",
							src: asset(site.story.quoteBg.image),
							alt: "",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ jsx("canvas", {
							className: "story-quote-visual__petals",
							ref: petalsRef,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ jsx("blockquote", {
							className: "story-quote-visual__text",
							style: { margin: 0 },
							children: site.story.quote
						}),
						/* @__PURE__ */ jsx("p", {
							className: "story-quote-visual__sign",
							children: site.story.signature
						})
					]
				})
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
		style: {
			background: "linear-gradient(180deg, var(--wisteria-mist), #ffffff)",
			borderRadius: "var(--radius-xl)",
			paddingInline: "clamp(20px, 4vw, 48px)"
		},
		children: [
			/* @__PURE__ */ jsx(SectionHeading, { ...site.vineyard }),
			/* @__PURE__ */ jsx("h3", {
				className: "vineyard-facts-label",
				"data-reveal": "",
				children: site.ui.vineyardFacts
			}),
			/* @__PURE__ */ jsx("dl", {
				className: "vineyard-facts",
				"data-reveal": "",
				children: site.vineyard.facts.map((fact) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", { children: fact.label }), /* @__PURE__ */ jsx("dd", { children: fact.value })] }, fact.label))
			}),
			/* @__PURE__ */ jsx("div", {
				className: "vineyard-terraces",
				children: site.vineyard.terraces.map((terrace, index) => /* @__PURE__ */ jsxs("article", {
					"data-reveal": "",
					style: { "--reveal-delay": `${index * 90}ms` },
					children: [
						/* @__PURE__ */ jsxs("span", {
							className: "vineyard-index",
							children: ["0", index + 1]
						}),
						/* @__PURE__ */ jsx("h3", { children: terrace.title }),
						/* @__PURE__ */ jsx("p", { children: terrace.description })
					]
				}, terrace.title))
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
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		eyebrow: site.vineyard.eyebrow,
		title: site.vineyard.pageTitle,
		lead: site.vineyard.intro,
		image: site.vineyard.hero.image,
		imageAlt: site.vineyard.hero.imageAlt
	}), /* @__PURE__ */ jsxs("div", {
		className: "page-flow vineyard-page",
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
					"data-reveal": "",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "experience__media sb-media",
							children: /* @__PURE__ */ jsx("img", {
								src: asset(experience.image),
								alt: experience.imageAlt,
								loading: "lazy"
							})
						}),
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
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		eyebrow: site.visit.eyebrow,
		title: site.visit.pageTitle,
		lead: site.visit.intro,
		image: site.visit.hero.image,
		imageAlt: site.visit.hero.imageAlt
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
function useScrollFx() {
	useEffect(() => {
		if (typeof window === "undefined") return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		document.documentElement.classList.add("reveal-ready");
		const reveals = Array.from(document.querySelectorAll("[data-reveal]"));
		let io = null;
		if (typeof IntersectionObserver !== "undefined") {
			io = new IntersectionObserver((entries) => {
				for (const entry of entries) if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					io?.unobserve(entry.target);
				}
			}, {
				threshold: .14,
				rootMargin: "0px 0px -8% 0px"
			});
			reveals.forEach((el) => io?.observe(el));
		} else reveals.forEach((el) => el.classList.add("is-visible"));
		const parallax = Array.from(document.querySelectorAll("[data-parallax]"));
		let raf = 0;
		const apply = () => {
			raf = 0;
			const vh = window.innerHeight;
			for (const el of parallax) {
				const r = el.getBoundingClientRect();
				if (r.bottom < 0 || r.top > vh) continue;
				const progress = (r.top + r.height / 2 - vh / 2) / vh;
				el.style.setProperty("--parallax", `${(-progress * 42).toFixed(2)}px`);
			}
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(apply);
		};
		apply();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			io?.disconnect();
			if (raf) cancelAnimationFrame(raf);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			document.documentElement.classList.remove("reveal-ready");
		};
	}, []);
}
function App() {
	useScrollFx();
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
