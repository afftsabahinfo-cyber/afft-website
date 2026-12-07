import type { CampsiteListing, CampsiteSpot } from "./campsite-guide-data";

// New additions require dated operating evidence, not just an accessible profile.
const approvedAdditions: Record<string, Pick<CampsiteSpot, "activityEvidence" | "zhActivityEvidence" | "activitySourceUrl">> = {
  "Riverbug Kiulu Campsite": {
    activityEvidence: "Tourism Malaysia lists a Riverbug glamping offer valid through 31 December 2026.",
    zhActivityEvidence: "马来西亚旅游局列有有效至 2026 年 12 月 31 日的 Riverbug glamping 套餐。",
    activitySourceUrl: "https://www.malaysia.travel/storage/files/pdf/2026-Malaysia-Surreal-Experience.pdf#page=73",
  },
  "Kombuutan Camping & Nature Trails": {
    activityEvidence: "A recent operator post invites bookings for Kombuutan and Hout Bush. Check the exact site when enquiring.",
    zhActivityEvidence: "管理方近期贴文接受 Kombuutan 与 Hout Bush 预订；询问时请注明营地名称。",
    activitySourceUrl: "https://www.facebook.com/permalink.php?story_fbid=pfbid0ySumTJkivUwCE8sSg2WRj79fteMtFeiZuxkEeuFPxzHR99RwCSvGE7Lu1z2B8Stwl&id=100090890064910",
  },
  "Dahar Campsite - Sulap Ririkoton": {
    activityEvidence: "The operator's TikTok promotes camping facilities, with further posts visible in November 2026.",
    zhActivityEvidence: "管理方 TikTok 介绍露营设施，主页相关内容可见 2026 年 11 月动态。",
    activitySourceUrl: "https://www.tiktok.com/@sulapririkoton/video/7626179414811888917",
  },
};

// Public sources read on 6 December 2026. A readable profile is not a booking or price confirmation.
export const reviewedFacebookDetails: Array<[string, string?, string?]> = [
  [
    "kokolhillcampsite",
    "011-3637 1558",
    "Kampung Kokol Menggatal, Kota Kinabalu"
  ],
  [
    "KokolMamaHill",
    "011-2521 3738"
  ],
  [
    "ngkokolcampingsite",
    "011-1414 5563"
  ],
  [
    "myassociate",
    "013-556 6740"
  ],
  [
    "shalomvalleypark",
    "010-225 0945",
    "7.5 km Jalan Inanam Kiansom, Kota Kinabalu"
  ],
  [
    "KokolHobbiton",
    "013-880 0098"
  ],
  [
    "Papasecocampmarahang",
    "017-899 7815",
    "Jalan Kokol Tombongon, Manggatal, Kota Kinabalu"
  ],
  [
    "nuluhongroupstories",
    "012-826 0608",
    "Jalan Tenompok, Bundu Tuhan, Ranau"
  ],
  [
    "tegudontourismvillage",
    "013-602 4089"
  ],
  [
    "pmvcs",
    "014-650 4122",
    "Kg Melangkap Baru, Kota Belud"
  ],
  [
    "100075881679921",
    "013-886 7170"
  ],
  [
    "kisakotcampsite",
    "",
    "Kg Melangkap Tiong, Kota Belud"
  ],
  [
    "ecocampbayayatkadamaian",
    "019-812 2287",
    "Kg Bayayat, Kota Belud"
  ],
  [
    "100057138234613",
    "016-846 3207"
  ],
  [
    "daradaatcampsite",
    "019-539 2663",
    "Kg Kiau Taburi, Kota Belud"
  ],
  [
    "61556553215663",
    "014-376 2241",
    "Kg Tambatuon, Kota Belud"
  ],
  [
    "61574868159007",
    "018-950 5880"
  ],
  [
    "61575959492439",
    "011-1602 1101",
    "Kg Tambatuon, Kota Belud"
  ],
  [
    "100083508813018",
    "011-1269 2645",
    "Kg Kiau Taburi, Jalan Kundasang-Ranau"
  ],
  [
    "florence7msevenhomestay",
    "011-6366 3228"
  ],
  [
    "DRBNanamunBeach",
    "011-6529 2709"
  ],
  [
    "kiaufarmstay",
    "012-617 1407",
    "Kg Kiau Taburi, Kota Belud"
  ],
  [
    "100076145143098",
    "014-804 2365"
  ],
  [
    "nahandanghomestay",
    "013-254 7488",
    "Kg Melangkap Tiong, Kota Belud"
  ],
  [
    "100090769778792",
    "013-880 7452",
    "Kg Tambatuon, Kota Belud"
  ],
  [
    "100089929681378",
    "019-860 1936",
    "Kg Purak Ogis, Kota Belud"
  ],
  [
    "tambatuonhomesteadkb",
    "011-2900 6097",
    "Jalan Tambatuon, Kota Belud"
  ],
  [
    "KomfyKundasang",
    "011-5693 3710",
    "Mesilau, Kundasang, Ranau"
  ],
  [
    "discoverymaraganghill",
    "017-821 8798",
    "Jalan Access Mesilou Nature Centre, Ranau"
  ],
  [
    "himbaan",
    "016-810 9816",
    "Kg Himbaan, Bundu Tuhan, Ranau"
  ],
  [
    "TambiauForestHouseRanauSabah",
    "012-894 9578",
    "Jalan Kibbas Mohimboyon, Ranau"
  ],
  [
    "100063713734079",
    "019-888 4359",
    "Jalan Tenompok, Kg Bundu Tuhan, Ranau"
  ],
  [
    "61571449719298",
    "011-1111 1886",
    "Kg Himbaan, Bundu Tuhan, Ranau"
  ],
  [
    "100092522292666",
    "011-5136 3696",
    "Kg Tiwong, Jalan Kg Dumpiring Bawah, Kundasang, Ranau"
  ],
  [
    "61560725986964",
    "016-833 2773",
    "Kg Kinarasan, Ranau"
  ],
  [
    "61590364277361",
    "011-2777 3002",
    "Kg Pinawantai, Ranau"
  ],
  [
    "61560796890979",
    "018-666 0035",
    "Jalan Hotel Perkasa, Kundasang, Ranau"
  ],
  [
    "61574066081296",
    "011-2817 0891",
    "Kg Montoki, Kundasang, Ranau"
  ],
  [
    "100066463973151",
    "012-829 1691",
    "Lengquag, Lohan Skim 2, Ranau"
  ],
  [
    "100090843122616",
    "012-895 9579",
    "Kg Kepuakan, Ulu Sugut, Ranau"
  ],
  [
    "100063456286193",
    "014-231 9948"
  ],
  [
    "azzummarcampsite",
    "014-861 5158",
    "Kg Himbaan, Ranau"
  ],
  [
    "61570880141614",
    "014-853 9871",
    "Jalan Sosodikon, Kundasang, Ranau"
  ],
  [
    "61570414575315",
    "016-810 2568",
    "Kg Ulu Montoki, Kundasang, Ranau"
  ],
  [
    "61550438752478",
    "",
    "Kg Tiang Lama, Ranau"
  ],
  [
    "hawunvalley.kiulu",
    "010-369 0395",
    "Kg Gonipis Baru, Kiulu, Tuaran"
  ],
  [
    "kuriou.klc",
    "011-1311 5123"
  ],
  [
    "disanbaang",
    "013-804 2390",
    "Kg Ranap, Kiulu, Tuaran"
  ],
  [
    "caperhinocentre",
    "014-657 2827"
  ],
  [
    "lasmenkondispoint",
    "013-876 3878",
    "Kg Gamut Poturidong, Kiulu, Tuaran"
  ],
  [
    "61568383659929",
    "012-869 2029",
    "Kg Pinagon, Kiulu, Tuaran"
  ],
  [
    "d.idiamacampsite",
    "011-1413 9872",
    "Kg Pahu, Kiulu, Tuaran"
  ],
  [
    "100093331691481",
    "010-537 9823",
    "Kg Pukak, Kiulu, Tuaran"
  ],
  [
    "100077580715265",
    "011-1908 2609",
    "Kg Pahu Sogo-Sogo, Tuaran"
  ],
  [
    "61564400136035",
    "011-3685 3791",
    "Kg Pahu, Kiulu, Tuaran"
  ],
  [
    "100094907739370",
    "011-1954 5650",
    "Kg Tombung, Kiulu, Tuaran"
  ],
  [
    "100077270964796",
    "017-812 1389",
    "Kg Pahu, Kiulu, Tuaran"
  ],
  [
    "100063505363715",
    "011-2181 9381"
  ],
  [
    "kiulufarmstay",
    "019-326 3800",
    "Kg Mantob, Kiulu, Tuaran"
  ],
  [
    "picnic.camping.fishingpond",
    "013-879 0994"
  ],
  [
    "100063910121150",
    "012-840 4143"
  ],
  [
    "100063544602576",
    "011-3169 8337",
    "Jalan Tampasak-Kaiduan, Kg Kaiduan, Kinarut, Papar"
  ],
  [
    "wemmogindol",
    "019-880 1597"
  ],
  [
    "100065455151012",
    "019-965 6411",
    "Kg Kigandang, Mandalipau, Papar"
  ],
  [
    "100066984062498",
    "014-671 0829"
  ],
  [
    "100085649717725",
    "011-1604 8010",
    "Jalan PLKN Ovai, Papar"
  ],
  [
    "kumpatrivercampsitemembakutsabah",
    "014-354 6990",
    "Membakut — south of Papar"
  ],
  [
    "SawatanCampSite",
    "011-2686 5802",
    "KM34, Jalan Ulu Kimanis-Keningau, Kg Wolit"
  ],
  [
    "100047989886219",
    "013-545 8949"
  ],
  [
    "yunhaicampandstay",
    "010-397 8018",
    "Jalan Kokol-Tombongon, Kota Kinabalu"
  ],
  [
    "61566503069171",
    "016-922 2485",
    "Kg Mandalipau, Papar"
  ],
  [
    "100090890064910",
    "017-773 5774",
    "Kg Himbaan, Bundu Tuhan, Ranau"
  ]
];

export const reviewedWebSlugs = new Set(["melangkap-recreation-centre", "kundasang-farmhouse", "umea-glam-kundasang-by-leafy-thrive", "taralamas-campsite", "awan-awan-kundasang", "minurod-campsite"]);
export const limitedSourceSlugs = new Set(["skyhill-kokol", "manoria-village", "hooga-glamping-area", "dragon-pearl-beach-resort", "pantai-pekurung", "kiulu-river-park", "malambun-campsite", "kalangadan-hill-campsite", "utan-paradise-jungle-camp", "river-bay-beach", "himbaan-garden-stay-and-camping", "kokol-hobbiton-forest", "tamaza-acv-telipok", "shalom-valley-park"]);

export const campsiteUpdates: Record<string, Partial<CampsiteSpot>> = {
  "pokdi-mandalipau-campsite": {
    "highlight": "Riverside camping in Mandalipau with a forest setting. Ask about your pitch, hut option and river conditions before travelling.",
    "zhHighlight": "Mandalipau 河边营地，周围是森林；出发前确认营位、凉亭选择及河流状况。",
    "sourceUrl": "https://www.facebook.com/profile.php?id=61566503069171",
    "sourceLabel": "Pokdi official Facebook page",
    "tiktokUrl": "https://www.tiktok.com/@pokdi.campsite.ma/video/7712702995066146055",
    "bestFor": "Families and small groups looking for a riverside camp.",
    "zhBestFor": "想体验河边露营的家庭及小团队。"
  },
  "hout-bush-campsite": {
    "highlight": "A forest campsite and cabin option managed alongside Kombuutan. Confirm whether your booking is for Hout Bush campsite, cabin or Kombuutan.",
    "zhHighlight": "与 Kombuutan 同一管理方的森林露营及小木屋选择；预订时请说明 Hout Bush 营位、小木屋或 Kombuutan。",
    "facebookUrl": "https://www.facebook.com/people/Kombuutan-Camping-and-Nature-Trails/100090890064910/"
  },
  "nuluhon-homestay-and-campsite": {
    "highlight": "A village homestay and campsite on Jalan Tenompok in Bundu Tuhan, Ranau. Confirm camping space separately from the homestay.",
    "zhHighlight": "位于 Ranau 的 Bundu Tuhan、Jalan Tenompok，提供乡村住宿和露营；请分别确认住宿与搭帐营位。",
    "region": "ranau"
  },
  "yun-hai-camp-and-stay": {
    "highlight": "Kokol hillside camping with culvert tube rooms as a separate stay option. Check pitch size and vehicle access for your setup.",
    "zhHighlight": "Kokol 山区营地，另有涵管住宿选择；预订时确认营位大小与车辆能否到达。",
    "tiktokUrl": "https://www.tiktok.com/@jjdaimin/video/7713856274844142854"
  },
  "kokol-mamahill-camping-site": {
    "highlight": "Hill camping at Kokol with sunrise and sunset views. Mountain and city views depend on cloud and weather conditions.",
    "zhHighlight": "Kokol 山上露营，可观赏日出和日落；神山与城市景观视云量及天气而定。",
    "tiktokUrl": "https://www.tiktok.com/@kokolmamahillofficial/video/7705383813152525575"
  },
  "kokol-hill-campsite": {
    "highlight": "A Kokol hill campsite near Kota Kinabalu. The operator's booking notice lists 011-3637 1558 and 012-817 3189; use the official page to reconfirm before paying.",
    "zhHighlight": "亚庇附近的 Kokol 山区营地。官方预订公告列出 011-3637 1558 与 012-817 3189；付款前请通过官方页面再次确认。",
    "reviewNote": "Official booking notice and page reviewed. Fees and availability have not been confirmed directly.",
    "zhReviewNote": "已查看官方预订公告及主页；尚未直接确认收费与空位。"
  },
  "n-g-kokol-camping-site": {
    "highlight": "Camping on Kokol Hills with city views; the operator also offers a separate cabin stay.",
    "zhHighlight": "Kokol 山区露营，可欣赏城市景观；管理方另有小木屋住宿。"
  },
  "backyard-kokol": {
    "highlight": "An off-grid Kokol campsite. Confirm power, water, access and the exact pitch before arranging your equipment.",
    "zhHighlight": "Kokol 的离网露营选择；安排装备前先确认供电、用水、进场方式及营位。"
  },
  "papas-eco-camp-and-homestay-id-kalangadan": {
    "highlight": "Camping and homestay on the Kokol-Tombongon route, with river activities, hiking and group outdoor activities listed by the operator.",
    "zhHighlight": "Kokol-Tombongon 路段的营地与民宿，官方介绍包括河边活动、徒步及团队户外活动。"
  },
  "melangkap-recreation-centre": {
    "highlight": "Also known as MRC Campsite. Private riverside camping in Melangkap; the operator requires advance booking and does not accept walk-ins.",
    "zhHighlight": "又称 MRC Campsite，位于 Melangkap 的河边营地；官方要求提前预订，不接受直接到场。",
    "tiktokUrl": "https://www.tiktok.com/@mrc_campsite",
    "sourceUrl": "https://www.tiktok.com/@mrc_campsite/video/7711997704943013141",
    "sourceLabel": "MRC Campsite official TikTok",
    "sourceCheckedAt": "2026-12-06",
    "reviewStatus": "reviewed",
    "operatorPhone": "011-3331 9124",
    "watchOut": "Advance booking required. Confirm the chosen zone and river conditions.",
    "zhWatchOut": "必须提前预订，确认所选营区和河流水况。"
  },
  "polumpung-melangkap-camp-site": {
    "highlight": "A riverside campsite in Kg Melangkap Baru facing Mount Kinabalu, beside the Panataran River.",
    "zhHighlight": "位于 Kg Melangkap Baru，毗邻 Panataran 河，可欣赏神山景观。"
  },
  "eco-camp-bayayat-kadamaian": {
    "highlight": "Kg Bayayat camping with river activities and Singkug Hill hiking listed by the operator. Confirm which activities are available for your dates.",
    "zhHighlight": "Kg Bayayat 营地，官方介绍包括河边活动与 Singkug Hill 徒步；请确认出行日期可参加的项目。"
  },
  "daradaat-view": {
    "highlight": "Kadamaian riverside camping in Kg Kiau Taburi at the foot of Mount Kinabalu.",
    "zhHighlight": "神山脚下 Kg Kiau Taburi 的 Kadamaian 河边露营地。"
  },
  "double-view-campsite": {
    "highlight": "Camping in Kg Tambatuon, Kota Belud, with mountain scenery and a village setting.",
    "zhHighlight": "Kota Belud 的 Kg Tambatuon 营地，适合山景与乡村露营。"
  },
  "binombon-campsite": {
    "highlight": "Kg Tambatuon campsite with a forest and river setting, listed by the operator for family camping.",
    "zhHighlight": "Kg Tambatuon 的森林河边营地，官方介绍适合家庭露营。"
  },
  "drb-nanamun-beach": {
    "highlight": "Coastal camping-cabin stays at Nanamun. Confirm whether you are booking a cabin or a pitch for your own tent.",
    "zhHighlight": "Nanamun 海边露营小屋；请确认预订的是小屋，还是自带帐篷的营位。"
  },
  "kiau-paka-campsite-and-farmstay": {
    "highlight": "A farmstay and campsite in Kg Kiau Taburi, at the foot of Mount Kinabalu.",
    "zhHighlight": "位于神山脚下 Kg Kiau Taburi 的农庄住宿与营地。"
  },
  "tambutuon-homestead": {
    "highlight": "Tambatuon homestay with river surroundings and views towards Mount Kinabalu and Mount Nungkok. Confirm tent pitches separately from rooms.",
    "zhHighlight": "Tambatuon 的河边民宿，可眺望神山及 Nungkok 山；搭帐营位需与房间分开确认。"
  },
  "komfy-kundasang": {
    "highlight": "Komfy Kabins and Komfy Kamping are separate stay choices in Mesilau, Kundasang. Tell the operator whether you need a cabin or a camping pitch.",
    "zhHighlight": "Mesilau 的 Komfy Kabins 与 Komfy Kamping 是不同住宿选择；查询时请注明小木屋或露营营位。"
  },
  "discovery-maragang-hill": {
    "highlight": "Camping on lawn, deck or in a sheltered longhouse, plus glamping and homestay options near Maragang Hill in Mesilau.",
    "zhHighlight": "Mesilau 的 Maragang Hill 附近，官方列有草地、平台、有遮蔽长屋营位，以及 glamping 和民宿选择。"
  },
  "tambiau-forest": {
    "highlight": "Forest camping and trekking on the Kibbas-Mohimboyon route in Ranau.",
    "zhHighlight": "Ranau 的 Kibbas-Mohimboyon 路段，主打森林露营及徒步。"
  },
  "titimpakon-campsite-and-staycation": {
    "highlight": "Bundu Tuhan campsite and staycation at Kg Himbaan, with mountain scenery and cool highland air.",
    "zhHighlight": "Bundu Tuhan、Kg Himbaan 的营地及住宿，适合山景和凉爽高地体验。"
  },
  "dolungan-campsite": {
    "highlight": "A river and nature campsite in Kg Pinawantai, Ranau, offering space for family gatherings and outdoor events.",
    "zhHighlight": "Ranau 的 Kg Pinawantai 河边营地，官方介绍可安排家庭聚会及户外活动。"
  },
  "downhill-campsite": {
    "highlight": "Kundasang camping on Jalan Sosodikon, near Sosodikon Hill and the Desa Dairy Farm route.",
    "zhHighlight": "位于 Kundasang 的 Jalan Sosodikon，邻近 Sosodikon Hill 与 Desa Dairy Farm 路线。"
  },
  "olumaag-campsite": {
    "highlight": "Camping in Kg Tiang Lama on the Taralamas River Canyon route. Confirm canyon access and guiding separately.",
    "zhHighlight": "位于 Kg Tiang Lama、Taralamas River Canyon 路线；峡谷开放及向导安排需另行确认。"
  },
  "hawun-valley-kiulu-camping": {
    "highlight": "Kiulu highland camping, chalets and a cafe, with hiking and sunrise or sunset viewing. The operator limits swimming access to its private Hawun room option.",
    "zhHighlight": "Kiulu 高地露营、小木屋与咖啡馆，另有徒步及日出日落景观；官方注明泳池限私人 Hawun 房型使用。"
  },
  "kondis-point": {
    "highlight": "A campsite and picnic area in Kg Gamut Poturidong, Kiulu, with rafting, hiking and group activities listed by the operator.",
    "zhHighlight": "Kiulu 的 Kg Gamut Poturidong 营地及野餐区，官方列有漂流、徒步和团队活动。"
  },
  "boribi-campsite": {
    "highlight": "Tent camping and rest-house stays in Kg Pinagon, Kiulu. Confirm which stay option and facilities your quote includes.",
    "zhHighlight": "Kiulu 的 Kg Pinagon 提供搭帐与休息屋住宿；请确认报价包含的住宿类型及设施。"
  },
  "d-idiama-campsite": {
    "highlight": "River picnics and camping in Kg Pahu, Kiulu.",
    "zhHighlight": "Kiulu 的 Kg Pahu 河边野餐及露营地。"
  },
  "ratau-campsite": {
    "highlight": "Community-run camping and picnics beside the Kimoulau River in Kg Ratau, Kiulu.",
    "zhHighlight": "Kiulu 的 Kg Ratau 社区营地，位于 Kimoulau 河畔，适合露营及野餐。"
  },
  "dumbio-campsite": {
    "highlight": "A community-referenced campsite at Kg Kayangat, Tenghilan. Confirm facilities and overnight arrangements directly.",
    "zhHighlight": "社区公开贴文介绍的 Tenghilan、Kg Kayangat 营地；设施和过夜安排需直接确认。",
    "location": "Kg Kayangat, Tenghilan, Tuaran"
  },
  "kaiduan-homestay-ebt-campsite": {
    "highlight": "EBT Campsite and Kaiduan Homestay offer a village and river setting in Kinarut, Papar, with camping and jungle trails.",
    "zhHighlight": "位于 Kinarut、Papar 的 Kaiduan 村落，EBT Campsite 与民宿提供河边露营及林间步道。",
    "tiktokUrl": "https://www.tiktok.com/@ebtcampsite1/video/7715653074424990994"
  },
  "mondoringin-campsite": {
    "highlight": "Mandalipau campsite. The official page lists weekends and public holidays; confirm access before planning a weekday trip.",
    "zhHighlight": "Mandalipau 营地；官方主页列出周末及公共假日开放，平日前往请先确认。"
  },
  "hidden-paradise-resort": {
    "highlight": "An Ovai, Papar riverside resort with outdoor activities. Confirm camping, activity availability and package inclusions for your visit.",
    "zhHighlight": "位于 Papar 的 Ovai 河边度假地，提供户外活动；露营安排、活动及套餐内容需另行确认。",
    "tiktokUrl": "https://www.tiktok.com/@jennyhws/video/7661699390263790866"
  },
  "kumpat-river-campsite": {
    "highlight": "A riverside mini resort, cabin and campsite in Membakut, south of Papar. Included here as a nearby south-coast route option, outside Papar district.",
    "zhHighlight": "位于 Papar 以南 Membakut 的河边小型度假地、小木屋及营地；作为南行路线附近选择收录，实际不属 Papar 县。"
  },
  "sawatan-camp-site-scs": {
    "highlight": "A nature campsite at KM34 on the Ulu Kimanis-Keningau road, in the Kg Wolit area. Confirm the mountain-road approach and arrival time.",
    "zhHighlight": "位于 Ulu Kimanis-Keningau 公路 KM34、Kg Wolit 一带；请先确认山区路况与抵达时间。"
  },
  "hooga-glamping-area": {
    "highlight": "A Sabah travel guide mentions this Kundasang glamping name, but the operator and exact site still need confirmation.",
    "zhHighlight": "Sabah 旅游文章曾提及这个 Kundasang glamping 名称，但管理方与准确地点仍待确认。",
    "hidePhoto": true,
    "reviewStatus": "needs-confirmation",
    "reviewNote": "The former Facebook link belongs to a same-name business in Mexico and has been removed. Confirm the Sabah operator before planning a stay.",
    "zhReviewNote": "原 Facebook 链接属于墨西哥同名商家，已移除；计划住宿前需确认 Sabah 管理方。"
  },
  "pantai-pekurung": {
    "highlight": "A coastal place retained from the earlier Papar list. Camping permission and the operator still need confirmation.",
    "zhHighlight": "保留自旧 Papar 名单的海边地点；露营许可及管理方仍待确认。",
    "hidePhoto": true,
    "reviewStatus": "needs-confirmation",
    "reviewNote": "The old social post does not identify this campsite. Do not use it as operator or photo verification.",
    "zhReviewNote": "旧社交贴文未明确标识此营地，不能作为管理方或照片核实依据。"
  },
  "daparak-campsite": {
    "hidePhoto": true,
    "reviewStatus": "needs-confirmation",
    "reviewNote": "The earlier image showed nearby Daparak Hill, not a confirmed campsite pitch; it has been hidden.",
    "zhReviewNote": "旧照片显示附近 Daparak Hill，并非已确认营位，因此已隐藏。"
  },
  "dragon-pearl-beach-resort": {
    "reviewStatus": "needs-confirmation",
    "reviewNote": "The linked profile contains conflicting locality and contact information. Confirm the operator through an independent source.",
    "zhReviewNote": "关联主页的地区与联系资料存在矛盾，请另行确认管理方。"
  },
  "kiulu-river-park": {
    "reviewStatus": "needs-confirmation",
    "reviewNote": "The public page gives a Kota Kinabalu office address. Confirm the actual campsite pin and overnight access.",
    "zhReviewNote": "公开主页列的是亚庇办公室地址，请另行确认营地定位及过夜安排。"
  }
};
// Keep every existing listing and its status. Doubts go to the owner's review report.
Object.assign(campsiteUpdates, {
  "malambun-campsite": {
    operatorPhone: "011-6451 1658", sourceCheckedAt: "2026-12-07", reviewStatus: "reviewed",
    activityEvidence: "The operator advertises visits through December 2026.",
    zhActivityEvidence: "管理方宣传接待至 2026 年 12 月。",
    activitySourceUrl: "https://www.facebook.com/photo/?fbid=1113874001597777",
  },
  "manoria-village": {
    operatorPhone: "013-209 8814", sourceCheckedAt: "2026-12-07", reviewStatus: "needs-confirmation",
    tiktokUrl: "https://www.tiktok.com/@manoria.village",
    reviewNote: "Please confirm reopening and road access with the operator before planning a visit.",
    zhReviewNote: "安排出行前，请先向管理方确认恢复营业及道路通行情况。",
  },
  "river-bay-beach": {
    sourceCheckedAt: "2026-12-07", reviewStatus: "reviewed",
    sourceUrl: "https://www.dailyexpress.com.my/interest/3039/dozen-camping-sites-for-holiday-makers/",
    sourceLabel: "Daily Express camping event report, 10 October 2025",
    highlight: "A Tuaran beach campsite which hosted a large overnight camping event reported in October 2025. Confirm the current pitch arrangements directly.",
    zhHighlight: "Tuaran 海边营地；2025 年 10 月新闻报道了其大型过夜露营活动。现行营位安排请另行确认。",
  },
  "tamaza-acv-telipok": { sourceCheckedAt: "2026-12-07", reviewStatus: "needs-confirmation" },
  "utan-paradise-jungle-camp": {
    sourceCheckedAt: "2026-12-07", reviewStatus: "needs-confirmation",
    facebookUrl: "https://www.facebook.com/utanparadise",
    operatorPhone: "019-897 4641",
    location: "KM35 Ulu Kimanis-Keningau road, Papar",
  },
  "himbaan-garden-stay-and-camping": {
    operatorPhone: "016-810 9816", sourceCheckedAt: "2026-12-07", reviewStatus: "needs-confirmation",
    reviewNote: "Recent posts advertise rooms. Ask whether overnight tent camping is currently offered.",
    zhReviewNote: "近期贴文推广客房；请另外确认目前是否仍提供过夜帐篷露营。",
  },
});

// Explicitly remove links which led to unrelated businesses or unidentified personal posts.
campsiteUpdates["hooga-glamping-area"].facebookUrl = undefined;
campsiteUpdates["pantai-pekurung"].facebookUrl = undefined;

export const candidateCampsites: CampsiteListing[] = [
  {
    "name": "Riverbug Kiulu Campsite",
    "region": "tuaran",
    "location": "Kg Rangalau Lama, Kiulu, Tuaran",
    "sourceUrl": "https://booktapak.com/property/riverbug-kiulu",
    "sourceLabel": "Riverbug / Booktapak listing",
    "highlight": "Riverside camping at The Adventure Centre, Kiulu, with rafting and kayaking offered separately. Confirm the pitch or glamping package before booking.",
    "zhHighlight": "Kiulu 的 The Adventure Centre 河边营地，另有漂流及皮划艇活动；请先确认是自搭营位或 glamping 套餐。",
    "operatorPhone": "019-820 4921",
    "tiktokUrl": "https://www.tiktok.com/@t10xyz/video/7589127715341503765",
    "sourceStatus": "web",
    "feeNote": "Confirm the current pitch or package price for your dates.",
    "entranceNote": "Confirm admission, child rates and activity charges separately.",
    "zhFeeNote": "请按日期确认现行营位或套餐收费。",
    "zhEntranceNote": "入场、儿童及活动费用请另行确认。",
    "sourceCheckedAt": "2026-12-06",
    "reviewStatus": "reviewed",
    "hidePhoto": true
  },
  {
    "name": "Patod Campsite & Waterpark",
    "region": "ranau",
    "location": "Kg Poring, Ranau",
    "sourceUrl": "https://www.tiktok.com/@patodwaterpark/video/7576893736722910472",
    "sourceLabel": "Patod official TikTok",
    "highlight": "Camping and a waterpark in Kg Poring. The operator lists the waterpark at 10am–6pm and camping by arrangement; check the opening dates and activity charges.",
    "zhHighlight": "Kg Poring 的营地与水上乐园。官方贴文列水上乐园时间为 10am–6pm，露营另行安排；请确认开放日期与活动收费。",
    "operatorPhone": "019-604 8085",
    "tiktokUrl": "https://www.tiktok.com/@patodwaterpark",
    "sourceStatus": "web",
    "feeNote": "Confirm the current pitch or package price for your dates.",
    "entranceNote": "Confirm admission, child rates and activity charges separately.",
    "zhFeeNote": "请按日期确认现行营位或套餐收费。",
    "zhEntranceNote": "入场、儿童及活动费用请另行确认。",
    "sourceCheckedAt": "2026-12-06",
    "reviewStatus": "reviewed",
    "hidePhoto": true
  },
  {
    "name": "Kombuutan Camping & Nature Trails",
    "region": "ranau",
    "location": "Kg Himbaan, Bundu Tuhan, Ranau",
    "sourceUrl": "https://www.facebook.com/people/Kombuutan-Camping-and-Nature-Trails/100090890064910/",
    "sourceLabel": "Kombuutan official Facebook",
    "highlight": "Bundu Tuhan camping and nature trails under the same operator as Hout Bush. Specify Kombuutan when asking about the pitch, access and facilities.",
    "zhHighlight": "Bundu Tuhan 的露营及自然步道，与 Hout Bush 同一管理方；询问营位、进场方式和设施时请注明 Kombuutan。",
    "operatorPhone": "017-773 5774",
    "facebookUrl": "https://www.facebook.com/people/Kombuutan-Camping-and-Nature-Trails/100090890064910/",
    "sourceStatus": "web",
    "feeNote": "Confirm the current pitch or package price for your dates.",
    "entranceNote": "Confirm admission, child rates and activity charges separately.",
    "zhFeeNote": "请按日期确认现行营位或套餐收费。",
    "zhEntranceNote": "入场、儿童及活动费用请另行确认。",
    "sourceCheckedAt": "2026-12-06",
    "reviewStatus": "reviewed",
    "hidePhoto": true
  },
  {
    "name": "Dahar Campsite - Sulap Ririkoton",
    "region": "tuaran",
    "location": "Kg Rangalau Lama, Kiulu, Tuaran",
    "sourceUrl": "https://www.tiktok.com/@sulapririkoton/video/7626179414811888917",
    "sourceLabel": "Sulap Ririkoton official TikTok",
    "highlight": "Riverside huts and tent space at Dahar Campsite. The operator lists toilets, showers, washing sinks and a surau. Fishing is prohibited in the tagal river.",
    "zhHighlight": "Dahar Campsite 的河边凉亭与搭帐区域；官方列有厕所、淋浴、洗涤水槽和祈祷室，tagal 河段禁止捕鱼。",
    "operatorPhone": "014-853 2881",
    "tiktokUrl": "https://www.tiktok.com/@sulapririkoton/video/7626179414811888917",
    "sourceStatus": "web",
    "feeNote": "Confirm the current pitch or package price for your dates.",
    "entranceNote": "Confirm admission, child rates and activity charges separately.",
    "zhFeeNote": "请按日期确认现行营位或套餐收费。",
    "zhEntranceNote": "入场、儿童及活动费用请另行确认。",
    "sourceCheckedAt": "2026-12-06",
    "reviewStatus": "reviewed",
    "hidePhoto": true
  },
  {
    "name": "Kg Lubok Riverside Campsite & Recreation Centre",
    "region": "tuaran",
    "location": "Kg Lubok, Kiulu, Tuaran",
    "sourceUrl": "https://www.tiktok.com/@cyqapinky/video/7583701231688830215",
    "sourceLabel": "Visitor TikTok report; operator confirmation needed",
    "highlight": "A visitor report identifies riverside camping and picnic facilities at Kg Lubok, Kiulu. Confirm overnight permission, the entrance road and facilities directly.",
    "zhHighlight": "游客贴文介绍 Kiulu、Kg Lubok 的河边露营及野餐设施；过夜许可、进场路和设施需向管理方确认。",
    "tiktokUrl": "https://www.tiktok.com/@cyqapinky/video/7583701231688830215",
    "sourceStatus": "community",
    "feeNote": "Confirm the current pitch or package price for your dates.",
    "entranceNote": "Confirm admission, child rates and activity charges separately.",
    "zhFeeNote": "请按日期确认现行营位或套餐收费。",
    "zhEntranceNote": "入场、儿童及活动费用请另行确认。",
    "sourceCheckedAt": "2026-12-06",
    "reviewStatus": "needs-confirmation",
    "hidePhoto": true
  },
  {
    "name": "D'Dolung Riverside C&C",
    "region": "kota-belud",
    "location": "Kota Belud, Kadamaian river area",
    "sourceUrl": "https://www.tiktok.com/@ddolung.riverside/video/7612971067375684871",
    "sourceLabel": "D'Dolung Riverside official TikTok",
    "highlight": "Riverside camping in the Kadamaian area of Kota Belud. Ask for the exact map pin, available pitches and current facilities before planning your stay.",
    "zhHighlight": "Kota Belud、Kadamaian 一带的河边露营选择；安排住宿前请取得准确定位，确认营位及设施。",
    "tiktokUrl": "https://www.tiktok.com/@ddolung.riverside/video/7612971067375684871",
    "sourceStatus": "web",
    "feeNote": "Confirm the current pitch or package price for your dates.",
    "entranceNote": "Confirm admission, child rates and activity charges separately.",
    "zhFeeNote": "请按日期确认现行营位或套餐收费。",
    "zhEntranceNote": "入场、儿童及活动费用请另行确认。",
    "sourceCheckedAt": "2026-12-06",
    "reviewStatus": "reviewed",
    "hidePhoto": true
  },
  {
    "name": "Bayu Valle Mini Resort",
    "region": "papar",
    "location": "Kg Kundasang, Papar (not Kundasang, Ranau)",
    "sourceUrl": "https://www.tiktok.com/@bayu.valle.mini.r/video/7565483622556241173",
    "sourceLabel": "Bayu Valle official TikTok",
    "highlight": "Camping and pavilion stays in Kg Kundasang, Papar. This is not Kundasang in Ranau. The operator offers daytime BBQ and overnight camping options.",
    "zhHighlight": "位于 Papar 的 Kg Kundasang，提供露营及凉亭选择；不是 Ranau 的 Kundasang。官方另列日间 BBQ 及过夜露营。",
    "operatorPhone": "013-562 6211",
    "tiktokUrl": "https://www.tiktok.com/@bayu.valle.mini.r/video/7573146626227768597",
    "sourceStatus": "web",
    "feeNote": "Confirm the current pitch or package price for your dates.",
    "entranceNote": "Confirm admission, child rates and activity charges separately.",
    "zhFeeNote": "请按日期确认现行营位或套餐收费。",
    "zhEntranceNote": "入场、儿童及活动费用请另行确认。",
    "sourceCheckedAt": "2026-12-06",
    "reviewStatus": "reviewed",
    "hidePhoto": true
  },
  {
    "name": "Papar Green Farm Retreat",
    "region": "papar",
    "location": "Kinarut, Papar",
    "sourceUrl": "https://www.tiktok.com/@papar_green_farm_/video/7696486324580175124",
    "sourceLabel": "Papar Green Farm Retreat official TikTok",
    "highlight": "A farm retreat in Kinarut with an operator-advertised tent package. Confirm what the tent package includes and whether self-pitched tents are accepted.",
    "zhHighlight": "Kinarut 的农场休闲地，官方发布了帐篷套餐；请确认包含物品，以及是否接受自带帐篷。",
    "tiktokUrl": "https://www.tiktok.com/@papar_green_farm_/video/7696486324580175124",
    "sourceStatus": "web",
    "feeNote": "Confirm the current pitch or package price for your dates.",
    "entranceNote": "Confirm admission, child rates and activity charges separately.",
    "zhFeeNote": "请按日期确认现行营位或套餐收费。",
    "zhEntranceNote": "入场、儿童及活动费用请另行确认。",
    "sourceCheckedAt": "2026-12-06",
    "reviewStatus": "reviewed",
    "hidePhoto": true
  },
  {
    "name": "Morugion Farmstay & Camping Ground",
    "region": "kota-belud",
    "location": "Kota Belud",
    "sourceUrl": "https://kopmorugion.com/",
    "sourceLabel": "Morugion cooperative official website",
    "highlight": "Farmstay and camping offered by Koperasi Pelancongan Morugion Kota Belud. Confirm the exact arrival point, facilities and camping arrangements.",
    "zhHighlight": "由 Koperasi Pelancongan Morugion Kota Belud 提供的农庄住宿及露营；请确认集合地点、设施和搭帐安排。",
    "operatorPhone": "014-654 4811",
    "sourceStatus": "web",
    "feeNote": "Confirm the current pitch or package price for your dates.",
    "entranceNote": "Confirm admission, child rates and activity charges separately.",
    "zhFeeNote": "请按日期确认现行营位或套餐收费。",
    "zhEntranceNote": "入场、儿童及活动费用请另行确认。",
    "sourceCheckedAt": "2026-12-06",
    "reviewStatus": "reviewed",
    "hidePhoto": true
  },
  {
    "name": "Miki Survival Camp",
    "region": "kota-belud",
    "location": "Kota Belud; guided jungle approach",
    "sourceUrl": "https://rural.stb-it-unit.hopto.me/miki-survival-camp/",
    "sourceLabel": "Sabah Rural Tourism listing",
    "highlight": "A jungle camping and outdoor education experience reached by a hike. Arrange guiding and access first; this is not a drive-in car-camping pitch.",
    "zhHighlight": "需要徒步进入的丛林露营及户外教育体验；请先安排向导和进场事宜，不属于车辆直达的车边营位。",
    "operatorPhone": "013-874 2146",
    "sourceStatus": "web",
    "feeNote": "Confirm the current pitch or package price for your dates.",
    "entranceNote": "Confirm admission, child rates and activity charges separately.",
    "zhFeeNote": "请按日期确认现行营位或套餐收费。",
    "zhEntranceNote": "入场、儿童及活动费用请另行确认。",
    "sourceCheckedAt": "2026-12-06",
    "reviewStatus": "reviewed",
    "hidePhoto": true
  }
];


export const newCampsites: CampsiteListing[] = candidateCampsites
  .filter((spot) => Boolean(approvedAdditions[spot.name]))
  .map((spot) => ({ ...spot, ...approvedAdditions[spot.name], sourceCheckedAt: "2026-12-07" }));
