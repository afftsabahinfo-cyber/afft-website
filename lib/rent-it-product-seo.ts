import type { Metadata } from "next";
import { getLocalizedRentItBestFor } from "@/lib/rent-it-best-for";
import { checkedInRentItFallbackCatalog } from "@/lib/rent-it-fallback-catalog";
import {
  getRentItCatalogMetrics,
  type RentItLiveProduct,
} from "@/lib/rent-it-live-catalog";
import { rentItSeriesAnchor } from "@/lib/rent-it-series";

export type RentItProductLocale = "en" | "zh-Hans";

const siteUrl = "https://afft.club";
const aeroCumulusShellSlug = "snow-peak-aero-cumulus-shell-tp-480";
const landLockXSlug = "snow-peak-land-lock-x-tp-672";
const opolarTwelveInchFanSlug = "opolar-12-inch-rechargeable-camping-fan";
const jblPartyBoxSlug = "jbl-partybox-on-the-go-2-plus";

const productDisplayImageOverrides: Record<string, string> = {
  "philips-tb8501-55l-outdoor-refrigerator-set":
    "/images/rent-it/philips-tb8501-55l-outdoor-refrigerator-set.gif",
};

export const activeRentItSeoProducts = getRentItCatalogMetrics(
  checkedInRentItFallbackCatalog,
).activeProducts;

export function getActiveRentItProduct(slug: string) {
  return activeRentItSeoProducts.find((product) => product.slug === slug);
}

export function getRentItProductDisplayImage(product: RentItLiveProduct) {
  return productDisplayImageOverrides[product.slug] || product.image;
}

export function getRelatedRentItProducts(product: RentItLiveProduct) {
  return activeRentItSeoProducts
    .filter(
      (candidate) =>
        candidate.productId !== product.productId &&
        candidate.series.trim() === product.series.trim(),
    )
    .slice(0, 3);
}

export function getRentItProductPath(
  product: RentItLiveProduct,
  locale: RentItProductLocale,
) {
  return locale === "zh-Hans"
    ? `/zh/rent-it/${product.slug}`
    : `/rent-it/${product.slug}`;
}

export function getRentItSeriesPath(
  product: RentItLiveProduct,
  locale: RentItProductLocale,
) {
  const routeBySeries: Record<string, string> = {
    "Creator Series": "creator-series",
    "Camp Lifestyle Series": "camp-lifestyle-series",
    "Premium Camp Series": "premium-camp-series",
    "Tent Experience Series": "tent-experience-series",
  };
  const route = routeBySeries[product.series.trim()];
  const base = locale === "zh-Hans" ? "/zh/rent-it" : "/rent-it";

  return route
    ? `${base}/${route}`
    : `${base}#${rentItSeriesAnchor(product.series)}`;
}

export function formatRentItPrice(
  product: RentItLiveProduct,
  locale: RentItProductLocale,
) {
  if (locale === "en") return product.publicPrice;

  const match = product.publicPrice.match(
    /RM\s*([\d,]+(?:\.\d+)?)\s*\/\s*([^/]+)$/i,
  );
  if (!match) return product.publicPrice;

  const unit = match[2].trim().toLowerCase();
  const localizedUnit = unit === "day" ? "天" : unit === "night" ? "晚" : unit;
  return `RM${match[1]} 起 / ${localizedUnit}`;
}

function firstUsefulSentence(value: string) {
  const compact = value.replace(/\s+/g, " ").trim();
  const sentence = compact.match(/^.{40,220}?[.!?](?:\s|$)/u)?.[0] ?? compact;
  return sentence.length > 230 ? `${sentence.slice(0, 227).trim()}...` : sentence;
}

export function getRentItProductPageCopy(
  product: RentItLiveProduct,
  locale: RentItProductLocale,
) {
  const price = formatRentItPrice(product, locale);
  const isAeroCumulusShell = product.slug === aeroCumulusShellSlug;
  const isLandLockX = product.slug === landLockXSlug;
  const isOpolarTwelveInchFan = product.slug === opolarTwelveInchFanSlug;
  const isJblPartyBox = product.slug === jblPartyBoxSlug;
  const inclusions = product.confirmedInclusions?.filter(Boolean).slice(0, 5) ?? [];

  if (locale === "zh-Hans") {
    return {
      eyebrow: `${product.series} · 沙巴租借`,
      directAnswer: isAeroCumulusShell
        ? `在沙巴租借 ${product.officialName} 充气帐篷，${price}。适合家庭和自驾露营，配有大面积网窗，租借包含地布与气泵。`
        : isLandLockX
          ? `在沙巴向 AFFT 租借 ${product.officialName} 双室帐篷，${price}。有独立客厅和睡房，内帐可按两人或四人配置。`
        : isOpolarTwelveInchFan
          ? `在沙巴租借 OPOLAR 12 寸充电露营风扇，${price}。适合营地餐桌或有遮蔽的帐篷前厅。`
        : isJblPartyBox
          ? `在沙巴向 AFFT 租借 JBL PartyBox On-The-Go 2 Plus 便携蓝牙音箱，${price}。含两支无线麦克风，适合营地音乐或私人卡拉 OK。`
        : `在沙巴向 AFFT 租借 ${product.officialName}，${price}。不用购买整套装备，也能享受更舒服、更轻松的户外体验。`,
      experience: isAeroCumulusShell
        ? "收纳尺寸约 94 × 38 × 40 厘米，含气泵约 24 公斤。TPU 透明门、独立睡眠内帐及内垫需另询。"
        : isLandLockX
          ? "内帐可装在左右任一侧，大面积网窗有助通风。整套约 25.5 公斤，适合自驾。预订前请向 AFFT 确认营位空间、营钉和搭建安排；内垫、地布和炉具不包含。"
        : isOpolarTwelveInchFan
          ? "随附产品图标示电池容量为 30,000 mAh。续航会随风速和电池状态而变；租借前请向 AFFT 确认充电配件。使用时请保持风扇和充电接口干燥。"
        : isJblPartyBox
          ? "音箱额定功率为 100 W RMS，带灯光效果，IPX4 防泼溅但不防浸水。原厂标示音乐播放最长可达 15 小时，实际续航随音量和灯光设置而变。使用前请确认营地允许扩音，并遵守安静时段。"
        : "AFFT 把好产品租给客人，让露营、旅行和内容创作更容易开始。告诉我们日期、人数和用途，我们会帮你配对。",
      inclusions: isAeroCumulusShell
        ? ["TP-480 充气帐篷（含外帐与内层帐布）", "地布", "手动气泵", "门檐支架", "风绳及收纳袋"]
        : isLandLockX
          ? ["TP-672 外帐", "可切换两人或四人的睡眠内帐", "遮阳顶罩", "整套帐篷支架与风绳", "帐篷及支架收纳袋与杂物袋"]
        : isOpolarTwelveInchFan
          ? ["1 台 OPOLAR 12 寸充电露营风扇（含支架）"]
        : isJblPartyBox
          ? ["1 台 JBL PartyBox On-The-Go 2 Plus 音箱", "2 支 JBL 无线麦克风", "2 个麦克风支架", "1 条肩带", "1 条交流电源线"]
        : inclusions,
      photoCredit: isAeroCumulusShell ? "AFFT 营地实拍" : undefined,
      uses: getLocalizedRentItBestFor(
        product.bestFor,
        product.series,
        "zh-Hans",
      ),
      price,
      priceLabel: "公开租金",
      bestForLabel: "适合体验",
      availabilityLabel: "可用日期",
      includedLabel: "租借包含",
      includedFallback: "交接前由 AFFT 通过 WhatsApp 确认产品与配件。",
      arrangementLabel: "简单确认",
      arrangement: "到亚庇 Jesselton Quay 的 AFFT.club 自取。日期、数量、押金与特殊安排请通过 WhatsApp 确认。",
      relatedLabel: "同系列也可以看看",
      checkedLabel: "产品资料最后核对",
      ctaTitle: "想租这件产品？",
      ctaText: "把日期、租借天数和用途发给 AFFT，我们会确认可用性并建议合适组合。",
      ctaButton: "WhatsApp 查询",
      backLabel: "返回 Rent It",
      languageLabel: "English",
      detailsLabel: "查看产品与租借重点",
    };
  }

  return {
    eyebrow: `${product.series} · Sabah rental`,
    directAnswer: isAeroCumulusShell
      ? `Rent the ${product.officialName} inflatable shelter in Sabah. ${price}, with a groundsheet and pump for family or car camping.`
      : `Rent ${product.officialName} from AFFT in Sabah — ${price}. Enjoy better gear without buying the full setup.`,
    experience: isAeroCumulusShell
      ? "Mesh panels help with airflow. It packs to 94 × 38 × 40 cm and weighs about 24 kg with the pump. Ask AFFT separately if you need the optional TPU door set, a Shelter Inner Duo sleeping tent, or an inner mat."
      : isLandLockX
        ? "The sleeping room fits either side and can be set up for two or four people. The kit weighs about 25.5 kg. Check pitch space, pegs and setup with AFFT before booking. The optional inner mat, groundsheet and stove are not included."
      : firstUsefulSentence(product.publicDescription),
    inclusions: isLandLockX ? product.confirmedInclusions ?? [] : inclusions,
    photoCredit: isAeroCumulusShell ? "Campsite photo by AFFT" : undefined,
    uses: product.bestFor.slice(0, 4),
    price,
    priceLabel: "Public rental price",
    bestForLabel: "Best experience fit",
    availabilityLabel: "Availability",
    includedLabel: "Rental includes",
    includedFallback: "AFFT confirms the product and handover accessories on WhatsApp before rental.",
    arrangementLabel: "Simple rental check",
    arrangement: "Collect at AFFT.club, Jesselton Quay, Kota Kinabalu. Confirm dates, quantity, deposit and any special arrangements on WhatsApp.",
    relatedLabel: "More from this series",
    checkedLabel: "Product details last checked",
    ctaTitle: "Want to rent this product?",
    ctaText: "Send AFFT your dates, rental duration and intended use. We will confirm availability and the practical next step.",
    ctaButton: "Check on WhatsApp",
    backLabel: "Back to Rent It",
    languageLabel: "中文",
    detailsLabel: "View product and rental essentials",
  };
}

function trimSeoTitle(value: string, suffix: string) {
  const maximumNameLength = Math.max(28, 65 - suffix.length);
  if (value.length <= maximumNameLength) return `${value}${suffix}`;

  const words = value.split(/\s+/u);
  let name = "";
  for (const word of words) {
    const next = name ? `${name} ${word}` : word;
    if (next.length > maximumNameLength) break;
    name = next;
  }
  return `${name || value.slice(0, maximumNameLength).trim()}${suffix}`;
}

function trimDescription(value: string) {
  const compact = value.replace(/\s+/g, " ").trim();
  return compact.length > 158 ? `${compact.slice(0, 155).trim()}...` : compact;
}

export function buildRentItProductMetadata(
  product: RentItLiveProduct,
  locale: RentItProductLocale,
): Metadata {
  const copy = getRentItProductPageCopy(product, locale);
  const canonical = getRentItProductPath(product, locale);
  const englishPath = getRentItProductPath(product, "en");
  const chinesePath = getRentItProductPath(product, "zh-Hans");
  const title = trimSeoTitle(
    product.officialName,
    locale === "zh-Hans" ? " 租借 | AFFT 沙巴" : " Rental | AFFT Sabah",
  );
  const description = trimDescription(copy.directAnswer);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: englishPath,
        "zh-Hans": chinesePath,
        "x-default": englishPath,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      images: product.image
        ? [{ url: product.image, alt: product.altText || product.officialName }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.image ? [product.image] : undefined,
    },
  };
}

export function getRentItProductLastModified(product: RentItLiveProduct) {
  return (
    product.sourceLastChecked ||
    checkedInRentItFallbackCatalog.updatedAt?.slice(0, 10) ||
    "2026-08-03"
  );
}

export function getRentItCatalogIdentity() {
  return {
    version: checkedInRentItFallbackCatalog.version,
    updatedAt: checkedInRentItFallbackCatalog.updatedAt,
    activeCount: activeRentItSeoProducts.length,
  };
}

export function absoluteRentItUrl(path: string) {
  return `${siteUrl}${path}`;
}
