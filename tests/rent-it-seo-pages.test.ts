import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import sitemap from "../app/sitemap";
import { generateStaticParams as generateEnglishProductParams } from "../app/rent-it/[product]/page";
import { generateStaticParams as generateChineseRentItParams } from "../app/zh/rent-it/[slug]/page";
import {
  activeRentItSeoProducts,
  buildRentItProductMetadata,
  getRentItCatalogIdentity,
  getRentItProductDisplayImage,
  getRentItProductPageCopy,
  getRentItProductPath,
} from "../lib/rent-it-product-seo";

test("the SEO page system generates one English and one Chinese page for every active product", () => {
  const identity = getRentItCatalogIdentity();
  const englishParams = generateEnglishProductParams();
  const chineseParams = generateChineseRentItParams();
  const chineseProductSlugs = new Set(chineseParams.map((item) => item.slug));
  const activeCount = activeRentItSeoProducts.length;

  assert.ok(typeof identity.version === "string");
  assert.match(identity.version, /^\d+(?:\.\d+)*$/);
  assert.equal(identity.activeCount, activeCount);
  assert.equal(new Set(activeRentItSeoProducts.map((item) => item.slug)).size, activeCount);
  assert.equal(englishParams.length, activeCount);
  assert.equal(chineseParams.length, activeCount + 4);
  assert.ok(
    activeRentItSeoProducts.every((product) =>
      chineseProductSlugs.has(product.slug),
    ),
  );
});

test("every product metadata set has self canonical, reciprocal hreflang and x-default", () => {
  for (const product of activeRentItSeoProducts) {
    const english = buildRentItProductMetadata(product, "en");
    const chinese = buildRentItProductMetadata(product, "zh-Hans");
    const englishPath = getRentItProductPath(product, "en");
    const chinesePath = getRentItProductPath(product, "zh-Hans");

    assert.equal(english.alternates?.canonical, englishPath);
    assert.equal(chinese.alternates?.canonical, chinesePath);
    assert.equal(english.alternates?.languages?.en, englishPath);
    assert.equal(english.alternates?.languages?.["zh-Hans"], chinesePath);
    assert.equal(english.alternates?.languages?.["x-default"], englishPath);
    assert.equal(chinese.alternates?.languages?.en, englishPath);
    assert.equal(chinese.alternates?.languages?.["zh-Hans"], chinesePath);
    assert.equal(chinese.alternates?.languages?.["x-default"], englishPath);
    assert.ok(String(english.description).length <= 158);
    assert.ok(String(chinese.description).length <= 158);
  }
});

test("sitemap contains two URLs per active product with reciprocal language alternates and real product dates", () => {
  const entries = sitemap();
  const byUrl = new Map(entries.map((entry) => [entry.url, entry]));

  for (const product of activeRentItSeoProducts) {
    const englishUrl = `https://afft.club${getRentItProductPath(product, "en")}`;
    const chineseUrl = `https://afft.club${getRentItProductPath(product, "zh-Hans")}`;
    const english = byUrl.get(englishUrl);
    const chinese = byUrl.get(chineseUrl);

    assert.ok(english, `missing ${englishUrl}`);
    assert.ok(chinese, `missing ${chineseUrl}`);
    assert.equal(english.alternates?.languages?.en, englishUrl);
    assert.equal(english.alternates?.languages?.["zh-Hans"], chineseUrl);
    assert.equal(english.alternates?.languages?.["x-default"], englishUrl);
    assert.equal(chinese.alternates?.languages?.en, englishUrl);
    assert.equal(chinese.alternates?.languages?.["zh-Hans"], chineseUrl);
    assert.equal(String(english.lastModified).slice(0, 10), product.sourceLastChecked);
  }
});

test("catalog tables link product names to the independent detail pages", () => {
  const liveGuide = readFileSync(
    new URL("../components/RentItLivePriceGuide.tsx", import.meta.url),
    "utf8",
  );
  const noScriptFallback = readFileSync(
    new URL("../components/RentItCatalogNoScriptFallback.tsx", import.meta.url),
    "utf8",
  );

  for (const source of [liveGuide, noScriptFallback]) {
    assert.match(source, /\/rent-it\/\$\{product\.slug\}/u);
    assert.match(source, /\/zh\/rent-it\/\$\{product\.slug\}/u);
  }
});

test("the Philips AD8090 has a public bilingual SEO page contract", () => {
  const product = activeRentItSeoProducts.find(
    (item) => item.productId === "AFFT-RENT-LIFESTYLE-031",
  );

  assert.ok(product);
  assert.equal(product.slug, "philips-ad8090-portable-ice-maker");
  assert.equal(product.officialName, "Philips AD8090 Portable Ice Maker");
  assert.equal(product.series, "Camp Lifestyle Series");
  assert.equal(product.publicPrice, "From RM49 / day");
  assert.equal(product.publicPriceAmount, 49);
  assert.equal(product.publicPriceUnit, "day");
  assert.equal(product.sourceLastChecked, "2026-08-30");
  assert.match(product.image, /^https:\/\/media\.afft\.club\/rent-it\//u);
  assert.equal(getRentItProductPath(product, "en"), "/rent-it/philips-ad8090-portable-ice-maker");
  assert.equal(getRentItProductPath(product, "zh-Hans"), "/zh/rent-it/philips-ad8090-portable-ice-maker");
});

test("the Philips TB8501 has a public bilingual SEO page and GIF contract", () => {
  const product = activeRentItSeoProducts.find(
    (item) => item.productId === "AFFT-RENT-PREMIUM-013",
  );

  assert.ok(product);
  assert.equal(product.slug, "philips-tb8501-55l-outdoor-refrigerator-set");
  assert.equal(product.officialName, "Philips TB8501 55L Outdoor Refrigerator Set");
  assert.equal(product.series, "Premium Camp Series");
  assert.equal(product.publicPrice, "From RM99 / day");
  assert.equal(product.publicPriceAmount, 99);
  assert.equal(product.publicPriceUnit, "day");
  assert.equal(product.sourceLastChecked, "2026-08-31");
  assert.match(product.image, /^https:\/\/media\.afft\.club\/rent-it\//u);
  assert.equal(
    getRentItProductDisplayImage(product),
    "/images/rent-it/philips-tb8501-55l-outdoor-refrigerator-set.gif",
  );
  assert.equal(
    getRentItProductPath(product, "en"),
    "/rent-it/philips-tb8501-55l-outdoor-refrigerator-set",
  );
  assert.equal(
    getRentItProductPath(product, "zh-Hans"),
    "/zh/rent-it/philips-tb8501-55l-outdoor-refrigerator-set",
  );
});

test("the DJI Osmo Pocket 4P has a public bilingual SEO page contract", () => {
  const product = activeRentItSeoProducts.find(
    (item) => item.productId === "AFFT-RENT-CREATOR-016",
  );

  assert.ok(product);
  assert.equal(product.slug, "dji-osmo-pocket-4p");
  assert.equal(product.officialName, "DJI Osmo Pocket 4P");
  assert.equal(product.series, "Creator Series");
  assert.equal(product.publicPrice, "From RM99 / day");
  assert.equal(product.publicPriceAmount, 99);
  assert.equal(product.publicPriceUnit, "day");
  assert.equal(product.sourceLastChecked, "2026-10-01");
  assert.match(product.image, /^https:\/\/media\.afft\.club\/rent-it\//u);
  assert.equal(getRentItProductPath(product, "en"), "/rent-it/dji-osmo-pocket-4p");
  assert.equal(getRentItProductPath(product, "zh-Hans"), "/zh/rent-it/dji-osmo-pocket-4p");
});

test("the DJI Osmo 360 II has a public bilingual SEO page contract", () => {
  const product = activeRentItSeoProducts.find(
    (item) => item.productId === "AFFT-RENT-CREATOR-017",
  );

  assert.ok(product);
  assert.equal(product.slug, "dji-osmo-360-ii");
  assert.equal(product.officialName, "DJI Osmo 360 II");
  assert.equal(product.series, "Creator Series");
  assert.equal(product.publicPrice, "From RM99 / day");
  assert.equal(product.publicPriceAmount, 99);
  assert.equal(product.publicPriceUnit, "day");
  assert.equal(product.sourceLastChecked, "2026-10-01");
  assert.match(product.image, /^https:\/\/media\.afft\.club\/rent-it\//u);
  assert.equal(getRentItProductPath(product, "en"), "/rent-it/dji-osmo-360-ii");
  assert.equal(getRentItProductPath(product, "zh-Hans"), "/zh/rent-it/dji-osmo-360-ii");
  assert.deepEqual(getRentItProductPageCopy(product, "zh-Hans").uses, [
    "360° 旅行视频",
    "户外与运动内容",
    "营地故事记录",
    "后期重构的竖屏社交短片",
  ]);
});

test("the Snow Peak TP-480 has bilingual product pages with public rental details and photo attribution", () => {
  const product = activeRentItSeoProducts.find(
    (item) => item.productId === "AFFT-RENT-TENT-006",
  );

  assert.ok(product);
  assert.equal(product.series, "Tent Experience Series");
  assert.equal(product.publicPrice, "From RM499 / day");
  assert.equal(getRentItProductPath(product, "en"), "/rent-it/snow-peak-aero-cumulus-shell-tp-480");
  assert.equal(getRentItProductPath(product, "zh-Hans"), "/zh/rent-it/snow-peak-aero-cumulus-shell-tp-480");
  assert.equal(getRentItProductDisplayImage(product), "https://afft.club/images/rent-it/snow-peak-aero-cumulus-shell-tp-480-afft-field.webp");
  const english = getRentItProductPageCopy(product, "en");
  const chinese = getRentItProductPageCopy(product, "zh-Hans");
  assert.ok(english.inclusions.includes("Manual air pump"));
  assert.ok(chinese.inclusions.includes("手动气泵"));
  assert.match(chinese.directAnswer, /充气帐篷.*RM499/u);
  assert.match(english.experience, /Optional TPU door set/iu);
  assert.equal(english.photoCredit, "Campsite photo by AFFT");
  assert.equal(chinese.photoCredit, "AFFT 营地实拍");
});

test("the Land Lock X uses the approved rental rate and AFFT field photo in both locales", () => {
  const product = activeRentItSeoProducts.find(
    (item) => item.productId === "AFFT-RENT-TENT-007",
  );
  assert.ok(product);
  assert.equal(product.series, "Tent Experience Series");
  assert.equal(product.publicPrice, "From RM599 / day");
  assert.equal(product.publicPriceAmount, 599);
  assert.equal(getRentItProductPath(product, "en"), "/rent-it/snow-peak-land-lock-x-tp-672");
  assert.equal(getRentItProductPath(product, "zh-Hans"), "/zh/rent-it/snow-peak-land-lock-x-tp-672");
  assert.match(getRentItProductDisplayImage(product), /^https:\/\/media\.afft\.club\/rent-it\/afft-04-tp672-jpg\/.+\.webp$/u);
  const english = getRentItProductPageCopy(product, "en");
  const chinese = getRentItProductPageCopy(product, "zh-Hans");
  assert.match(english.experience, /two or four people/u);
  assert.match(chinese.directAnswer, /双室帐篷.*RM599/u);
  assert.ok(chinese.inclusions.includes("可切换两人或四人的睡眠内帐"));
  assert.equal(english.photoCredit, undefined);
  assert.equal(chinese.photoCredit, undefined);
});

test("the OPOLAR 12-inch fan has separate bilingual rental pages", () => {
  const product = activeRentItSeoProducts.find(
    (item) => item.productId === "AFFT-RENT-LIFESTYLE-032",
  );
  assert.ok(product);
  assert.equal(product.series, "Camp Lifestyle Series");
  assert.equal(product.publicPrice, "From RM19 / day");
  assert.equal(getRentItProductPath(product, "en"), "/rent-it/opolar-12-inch-rechargeable-camping-fan");
  assert.equal(getRentItProductPath(product, "zh-Hans"), "/zh/rent-it/opolar-12-inch-rechargeable-camping-fan");
  assert.match(getRentItProductDisplayImage(product), /^https:\/\/media\.afft\.club\/rent-it\/afft-opolar-12-inch-camping-fan-jpg\/.+\.webp$/u);
  assert.match(getRentItProductPageCopy(product, "zh-Hans").directAnswer, /12 寸充电露营风扇.*RM19/u);
  assert.deepEqual(getRentItProductPageCopy(product, "zh-Hans").inclusions, [
    "1 台 OPOLAR 12 寸充电露营风扇（含支架）",
  ]);
});

test("JBL PartyBox has bilingual rental listings with two microphones", () => {
  const product = activeRentItSeoProducts.find(
    (item) => item.productId === "AFFT-RENT-LIFESTYLE-033",
  );
  assert.ok(product);
  assert.equal(product.series, "Camp Lifestyle Series");
  assert.equal(product.publicPrice, "From RM99 / day");
  assert.equal(getRentItProductPath(product, "en"), "/rent-it/jbl-partybox-on-the-go-2-plus");
  assert.equal(getRentItProductPath(product, "zh-Hans"), "/zh/rent-it/jbl-partybox-on-the-go-2-plus");
  assert.match(getRentItProductDisplayImage(product), /^https:\/\/media\.afft\.club\/rent-it\/.+\.webp$/u);
  assert.ok(getRentItProductPageCopy(product, "en").inclusions.includes("2 × JBL wireless microphones"));
  assert.ok(getRentItProductPageCopy(product, "zh-Hans").inclusions.includes("2 支 JBL 无线麦克风"));
  assert.doesNotMatch(JSON.stringify(product), /(?:RM|MYR)\s*2,?199\b|procurement|internalNote/iu);
});

test("the public snapshot excludes private procurement prices", () => {
  const snapshot = readFileSync(
    new URL("../lib/rent-it-fallback-snapshot.json", import.meta.url),
    "utf8",
  );

  assert.doesNotMatch(
    snapshot,
    /(?:RM|MYR)\s*(?:500|1,?500|2,?189|2,?419|8,?999)|procurement|internalNote/iu,
  );
});

test("build guard protects catalog v1.92 and the 67-product floor", () => {
  const guard = readFileSync(
    new URL("../scripts/guard-rent-it-catalog.mjs", import.meta.url),
    "utf8",
  );
  const packageJson = JSON.parse(
    readFileSync(new URL("../package.json", import.meta.url), "utf8"),
  );

  assert.match(guard, /minimumVersion = "1\.92"/u);
  assert.match(guard, /minimumActiveProducts = 67/u);
  assert.match(guard, /liveCatalogUrl/u);
  assert.match(packageJson.scripts.build, /guard-rent-it-catalog\.mjs/u);
  assert.match(packageJson.scripts["predeploy:pages"], /guard-rent-it-catalog\.mjs/u);
});
