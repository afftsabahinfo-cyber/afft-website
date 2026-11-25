export type LocalizedCustomerStory = {
  imageAlt: string;
  eyebrow: string;
  title: string;
  text: string;
  detail: string;
  href: string;
  cta: string;
  whatsappText: string;
  whatsappLabel: string;
  paragraphs?: string[];
  planningNote?: string;
};

export type CustomerStory = {
  slug: string;
  image: string;
  en: LocalizedCustomerStory;
  zh: LocalizedCustomerStory;
  photos?: Array<{ image: string; en: string; zh: string }>;
};

export const recentCustomerStories: CustomerStory[] = [
  {
    slug: "sabah-camp-and-charter",
    image: "/images/customer-stories/sabah-camp-charter/camp-setup.webp",
    en: {
      imageAlt: "Real AFFT camp with two tents, a covered table and chairs in the Sabah highlands",
      eyebrow: "Camping & Private Charter",
      title: "A mountain-view camp, with the journey arranged too",
      text: "Tents on the grass, a shaded table and Mount Kinabalu beyond the clouds. This real trip brought camping and private charter into one Sabah plan.",
      detail: "A camp to return to after a day out, with private transport planned around the group's stops.",
      paragraphs: [
        "The camp was more than a place to sleep. The tents, sheltered table and chairs gave the group a base for time outdoors, while the highland views made staying at camp part of the trip itself.",
        "Private charter connected the camping stay with the rest of the journey. Planning the transport and camp together meant the group could think about the route as a whole, including their arrival, activity stops and return to camp.",
        "These photographs show the actual setup and the mountain view from this trip. Tell AFFT whether you want a quiet stay at camp or more time exploring, and we can suggest a camp and transport plan for your dates."
      ],
      planningNote: "Camping setup, campsite fees, transport and extra equipment depend on your chosen arrangement. Ask AFFT for a written quote listing what is included. Mountain visibility depends on the weather.",
      href: "/camping", cta: "Explore Camping Packages",
      whatsappText: "Hi AFFT, I saw the mountain-view camping and private charter story. Please suggest a camp and transport plan. My dates: __. Guests: __. Starting point: __. Please confirm the total and inclusions.",
      whatsappLabel: "Plan My Camp & Charter",
    },
    zh: {
      imageAlt: "AFFT 沙巴高地真实营地，包含两顶帐篷、遮棚和桌椅",
      eyebrow: "露营与私人包车",
      title: "住进神山景色里，把露营和包车一起安排",
      text: "草地上的帐篷、天幕下的桌椅，还有云雾之间的神山。这次真实行程，把营地住宿与私人包车串成一趟沙巴体验。",
      detail: "白天出门走走，回来还有自己的露营空间；交通也跟着同行人的路线一起安排。",
      paragraphs: [
        "营地不只是晚上睡觉的地方。帐篷、遮棚与桌椅，让同行的人可以坐下来聊天、看风景，把待在户外的时间也留进行程里。照片中的布置，就是这次旅程实际使用的营地。",
        "私人包车则把营地和其他停靠点连接起来。先把抵达、外出活动与返回营地的交通排好，整趟旅程会更容易安排，也能按团队想要的节奏选择停留。",
        "有人想多留一点时间在营地，有人想白天到附近走走。把日期、人数和出发地点告诉 AFFT，我们会一起看适合的营地、路线和交通方式。"
      ],
      planningNote: "露营布置、营地费、包车与额外装备按选择分别确认，并在书面报价中列清楚。神山能见度会受天气影响。",
      href: "/zh/camping", cta: "查看露营套餐",
      whatsappText: "你好 AFFT，我看到神山景观露营与私人包车的真实案例。想请你建议营地与交通安排。日期：__。人数：__。出发地点：__。请确认总价与包含项目。",
      whatsappLabel: "查询露营与包车",
    },
    photos: [
      { image: "/images/customer-stories/sabah-camp-charter/kinabalu-view.webp", en: "Mount Kinabalu and passing clouds, photographed during the camping stay.", zh: "露营期间拍下的神山与流动云雾。" },
      { image: "/images/customer-stories/sabah-camp-charter/table-details.webp", en: "Table details from the real camp. Equipment is confirmed for each booking.", zh: "这次真实营地的桌面细节；每次安排的装备另行确认。" },
    ],
  },
  {
    slug: "daralamas-river",
    image: "/images/customer-stories/daralamas-river/river-valley.webp",
    en: {
      imageAlt: "Daralamas river valley with clear water, rocks and green forest",
      eyebrow: "Daralamas River Story",
      title: "A day among the rocks and river at Daralamas",
      text: "Away from the camp, this trip took in Daralamas: green riverbanks, close rock walls and a different side of Sabah's outdoors.",
      detail: "The real photos follow the landscape from the starting area to the river and the light between the canyon walls.",
      paragraphs: [
        "The setting changes as the route reaches the river. Trees line the banks, stones break up the water and the rock walls bring the scale of the valley into view. The photographs capture those details from the group's Daralamas day.",
        "It is a different rhythm from sitting at camp: time around the river, then a return to the wider trip. For visitors who want both a camping base and an outdoor activity, the important part is leaving enough time for the journey and the activity itself.",
        "Ask AFFT about fitting Daralamas into your Sabah route. We will check the available arrangement and the activity operator's current requirements for your group before you decide."
      ],
      planningNote: "River access depends on weather, water conditions and the activity operator. Confirm the route, guide, transport, fees and participation requirements in advance. This is not a promise that every route or water activity is included.",
      href: "/private-tours", cta: "Explore Private Trips",
      whatsappText: "Hi AFFT, I saw the Daralamas river story. Can this fit my Sabah trip? Dates: __. Guests: __. Please check the activity, route, transport, operator requirements and total quote.",
      whatsappLabel: "Ask About Daralamas",
    },
    zh: {
      imageAlt: "Daralamas 河谷实拍，河水、岩石与绿色树林",
      eyebrow: "Daralamas 河谷案例",
      title: "走进 Daralamas，看河水与岩壁之间的光",
      text: "离开营地，行程来到 Daralamas。河岸的绿意、近距离的岩壁和峡谷里的水流，让这趟沙巴户外旅程多了一种风景。",
      detail: "用实际拍下的出发点、河谷和峡谷照片，记录这一天的户外景色。",
      paragraphs: [
        "从出发区域到河边，眼前的景色渐渐换成树林、石头与水流。来到岩壁之间，阳光从上方照进来，河谷的层次也变得更清楚。这些照片记录的，就是这次 Daralamas 行程看到的现场。",
        "和待在营地的悠闲不同，河谷活动让白天多一点探索。想把它和露营放进同一趟旅程，除了活动本身，也要留好往返交通与休息时间。",
        "可以先把日期、人数和想参加的活动告诉 AFFT。我们会核实适合的路线、交通以及活动方当时的安排，让你了解清楚再决定。"
      ],
      planningNote: "河谷能否进入，需看天气、水位与活动方安排。路线、向导、交通、费用及参加条件须事先确认；照片中的水景不代表所有水上项目都包含。",
      href: "/zh/private-tours", cta: "查看私人行程",
      whatsappText: "你好 AFFT，我看到 Daralamas 河谷真实案例。想了解能否加入我的沙巴行程。日期：__。人数：__。请核实活动、路线、交通、活动方条件和总价。",
      whatsappLabel: "查询 Daralamas 安排",
    },
    photos: [
      { image: "/images/customer-stories/daralamas-river/arrival-view.webp", en: "The Daralamas starting area and the highland view.", zh: "Daralamas 出发区域与高地景色。" },
      { image: "/images/customer-stories/daralamas-river/canyon-light.webp", en: "Natural light and flowing water between the rock walls.", zh: "岩壁之间照进来的自然光，与脚下的水流。" },
    ],
  },
  {
    slug: "kinabalu-atv",
    image: "/images/customer-stories/kinabalu-atv/four-guests-privacy.webp",
    en: {
      imageAlt: "Four helmeted guests on four quad bikes at Kinabalu ATV, with faces covered by cute avatars",
      eyebrow: "ATV Customer Story",
      title: "Four guests, four ATVs and a Sabah outdoor morning",
      text: "Four helmeted guests, four quad bikes and a group photo at Kinabalu ATV. A real activity stop from this camping and private travel trip.",
      detail: "The four-person photo captures the group together at the starting area. Cartoon avatars protect every guest's face.",
      paragraphs: [
        "The ATV stop added an active morning to the group's Sabah itinerary. Before the ride, the four guests took a photo together with their bikes in front of the Kinabalu ATV sign, with the green hillside behind them.",
        "The starting area is part of the experience too: getting familiar with the quad bike and following the activity operator's instructions before heading onto the permitted route. The group could then continue with the rest of their trip.",
        "If you want an ATV stop alongside camping or a private trip, send AFFT your dates and group size. We can check how it fits with the route and transport, and confirm the activity details before you book."
      ],
      planningNote: "ATV is an activity to enquire about separately. Availability, route, duration, rider requirements, safety briefing, transport and price must be confirmed with AFFT and the activity operator.",
      href: "/private-tours", cta: "Explore Private Trips",
      whatsappText: "Hi AFFT, I saw the four-person Kinabalu ATV story. I'd like an ATV stop with my camping or private trip. Dates: __. Guests: __. Please confirm the operator, route, rider requirements, transport and total quote.",
      whatsappLabel: "Plan an ATV Stop",
    },
    zh: {
      imageAlt: "四位戴头盔的客人骑在四辆 ATV 上，四张脸均以可爱头像遮挡",
      eyebrow: "ATV 真实体验",
      title: "四个人，四辆 ATV，一起出发的沙巴户外早晨",
      text: "戴上头盔，坐上各自的 ATV，先在 Kinabalu ATV 招牌前留下一张四人合照。这是这趟露营与私人行程中的真实活动停靠点。",
      detail: "使用四人同框的现场照片，四张脸均以可爱头像遮挡，保留同行的快乐与客人隐私。",
      paragraphs: [
        "这次 ATV 体验，让沙巴行程多了一个动起来的早晨。四位客人和四辆车排在一起，背后是活动方招牌与绿色山坡，出发前先记录这一刻。",
        "到达活动起点后，熟悉车辆、听取活动方说明，再按允许的路线体验。把活动时间和交通衔接安排好，之后也能继续自己的露营或私人路线。",
        "如果你也想把 ATV 加进沙巴旅程，可以发送日期、人数和出发地点给 AFFT。我们会一起核实活动、交通与路线是否衔接得上，再确认实际安排。"
      ],
      planningNote: "ATV 需另行询问安排。供应、路线、时长、骑行条件、安全说明、交通与费用，须由 AFFT 和活动方事先确认。",
      href: "/zh/private-tours", cta: "查看私人行程",
      whatsappText: "你好 AFFT，我看到四人 Kinabalu ATV 真实案例。想把 ATV 加入露营或私人行程。日期：__。人数：__。请确认活动方、路线、骑行条件、交通与总价。",
      whatsappLabel: "查询 ATV 体验",
    },
  },
];

export const customerStories: CustomerStory[] = [
  ...recentCustomerStories,
  {
    slug: "private-charter-hidden-coast",
    image:
      "/images/customer-stories/private-charter-hidden-coast/private-charter-hidden-coast-story.jpg",
    en: {
      imageAlt:
        "AFFT private charter hidden Kota Kinabalu coast and sunset view",
      eyebrow: "Private Charter Story",
      title: "Private charter to a hidden Kota Kinabalu coast view",
      text: "A private charter can turn a simple Kota Kinabalu route into a slower search for coastal viewpoints near UMS, quiet back roads and sunset stops that fixed tours often miss.",
      detail:
        "This story is useful for guests who want AFFT to shape the car time around views, photos and flexible stops instead of only moving from point A to B.",
      href: "/car-rental",
      cta: "View Car Rental",
      whatsappText:
        "Hi AFFT, I saw the hidden coast private charter story and want to plan a flexible Kota Kinabalu route.",
      whatsappLabel: "Ask About Flexible Charter",
    },
    zh: {
      imageAlt: "AFFT 包车隐藏海边视角与 Kota Kinabalu 日落",
      eyebrow: "包车案例",
      title: "包车去更多隐藏海边视角",
      text: "包车旅游不只是交通。像大学府（UMS）后山海边、安静海岸路和临时夕阳点，很多固定团不会停的角度，反而可以慢慢发现。",
      detail:
        "适合想拍照、看海、看日落，或希望 AFFT 按天气和时间调整路线的旅客。",
      href: "/zh/car-rental",
      cta: "查看包车服务",
      whatsappText:
        "你好 AFFT，我看到包车隐藏海边视角案例，想了解 Kota Kinabalu 灵活包车路线。",
      whatsappLabel: "询问灵活包车",
    },
  },
  {
    slug: "explorer-camp-rm599",
    image:
      "/images/customer-stories/explorer-camp-rm599/explorer-camp-rm599-group-01-blur.webp",
    en: {
      imageAlt: "AFFT Explorer Camp RM599 real customer setup",
      eyebrow: "Camping Story",
      title: "Explorer Camp RM599 in real use",
      text: "A recent Explorer Camp booking showed how the setup feels beyond the poster: shelter, tent, table area and a slower 2D1N Sabah rhythm.",
      detail:
        "This story helps first-time campers understand what AFFT means by a ready-made camp experience.",
      href: "/packages/explorer-camp",
      cta: "View Explorer Camp",
      whatsappText:
        "Hi AFFT, I want details for the RM599 Explorer Camp package.",
      whatsappLabel: "Ask About RM599 Explorer Camp",
    },
    zh: {
      imageAlt: "AFFT RM599 Explorer Camp 真实露营现场",
      eyebrow: "露营案例",
      title: "RM599 Explorer Camp 真实露营现场",
      text: "真实预订让客人看到套餐落地后的样子：现成遮棚、帐篷、桌椅和更慢节奏的 2 天 1 夜沙巴户外体验。",
      detail:
        "这类故事能让第一次露营的客人更清楚自己订到的是什么。",
      href: "/zh/packages/explorer-camp",
      cta: "查看 Explorer Camp",
      whatsappText:
        "你好，我看到 Explorer Camp 真实案例，想了解 RM599 套餐。",
      whatsappLabel: "询问 RM599 Explorer Camp",
    },
  },
  {
    slug: "tiggo-8-pro-charter",
    image:
      "/images/customer-stories/tiggo-8-pro-charter/tiggo-8-pro-charter-group-01-privacy-watermarked.webp",
    en: {
      imageAlt: "AFFT Tiggo 8 Pro private Sabah mountain charter story",
      eyebrow: "Private Car Story",
      title: "Tiggo 8 Pro private Sabah mountain movement",
      text: "A private group used AFFT Tiggo 8 Pro Charter for a smoother Sabah mountain trip with more comfortable private movement.",
      detail:
        "This story is useful for guests who need transport support, not only a camping package.",
      href: "/car-rental",
      cta: "View Car Rental",
      whatsappText:
        "Hi AFFT, I want details for the Tiggo 8 Pro charter and private car service in Sabah.",
      whatsappLabel: "Ask About Tiggo 8 Pro Charter",
    },
    zh: {
      imageAlt: "AFFT Tiggo 8 Pro 包车服务真实案例",
      eyebrow: "包车案例",
      title: "Tiggo 8 Pro 私人包车高地路线",
      text: "小团队使用 AFFT Tiggo 8 Pro Charter，让机场、市区和高地移动更舒服、更稳定。",
      detail:
        "适合家庭、小团队和想把沙巴路线走得更顺的旅客。",
      href: "/zh/car-rental",
      cta: "查看包车服务",
      whatsappText:
        "你好，我看到 Tiggo 8 Pro 包车案例，想了解 AFFT 包车服务。",
      whatsappLabel: "询问 Tiggo 8 Pro 包车",
    },
  },
];

export const featuredCustomerStories = recentCustomerStories;

export const explorerCampPhotos = [
  {
    image:
      "/images/customer-stories/explorer-camp-rm599/explorer-camp-rm599-setup-01.webp",
    caption: "Real campsite setup before guests settled in.",
  },
  {
    image:
      "/images/customer-stories/explorer-camp-rm599/explorer-camp-rm599-detail-01.webp",
    caption: "Covered area and camp details for slower outdoor time.",
  },
  {
    image:
      "/images/customer-stories/explorer-camp-rm599/explorer-camp-rm599-night-01.webp",
    caption: "Night mood that makes the stay feel complete.",
  },
];
