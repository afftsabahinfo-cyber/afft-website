import { getLocalizedRentItBestFor } from "./rent-it-best-for";
import type { RentItLiveProduct } from "./rent-it-live-catalog";

const brands = [
  "Black Dog",
  "Snow Peak",
  "Mobi Garden",
  "Cargo Container",
  "DJI",
  "Helinox",
  "Naturehike",
  "Playdo",
  "Philips",
  "JBL",
  "OPOLAR",
  "Anker",
  "NEIGHBORHOOD",
  "OneTigris",
  "Bialetti",
  "Celestron",
  "Finel",
  "Iwatani",
  "JakeLah",
  "KZM",
  "OPPO",
  "Outask",
  "Ulanzi",
  "Xiaomi",
  "Yaber",
];

const equipmentTerms: [RegExp, string][] = [
  [/\bfan\b/i, "露营风扇"],
  [/refrigerator/i, "车载冰箱"],
  [/cooler box/i, "保冷箱"],
  [/chair/i, "露营椅子"],
  [/table\b/i, "露营桌子"],
  [/projector/i, "投影仪"],
  [/power station/i, "户外电源"],
  [/speaker|partybox/i, "蓝牙音箱"],
  [/mattress/i, "充气床垫"],
  [/light|lantern/i, "露营灯"],
  [/coffee/i, "咖啡"],
];

function compact(value: string) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
}

export function brandsFor(product: RentItLiveProduct) {
  const name = compact(product.officialName);
  const matches = brands.filter(
    (brand) =>
      name.startsWith(compact(brand)) ||
      product.officialName
        .split("×")
        .slice(1)
        .some((part) => compact(part).startsWith(compact(brand))),
  );
  if (
    !matches.length &&
    /^(Pocket 4|Creator Full Set)/i.test(product.officialName)
  )
    return ["DJI"];
  return matches.length ? matches : ["Other"];
}

export const defaultFilters = { query: "", series: "", brand: "", order: "" };

function price(product: RentItLiveProduct) {
  const amount = product.publicPrice.match(/RM\s*([\d,]+(?:\.\d+)?)/i);
  return amount ? Number(amount[1].replace(/,/g, "")) : null;
}

export function filterGear(
  products: RentItLiveProduct[],
  filters: typeof defaultFilters,
) {
  const terms = filters.query.trim().split(/\s+/).map(compact).filter(Boolean);
  const results = products.filter((p) => {
    if (
      p.status !== "Active" ||
      (filters.series &&
        (p.series.trim() || "Other Rent It") !== filters.series)
    )
      return false;
    if (filters.brand && !brandsFor(p).includes(filters.brand)) return false;
    if (!terms.length) return true;
    const categoryTerms = equipmentTerms
      .filter(([pattern]) => pattern.test(p.officialName))
      .map(([, label]) => label);
    if (p.series.trim() === "Tent Experience Series")
      categoryTerms.push("露营帐篷", "tent");
    const fields = [
      ...categoryTerms,
      p.officialName,
      p.slug,
      p.series,
      ...(p.searchAliases ?? []),
      ...p.bestFor,
      ...getLocalizedRentItBestFor(p.bestFor, p.series, "zh-Hans"),
    ].map(compact);
    return terms.every((term) => fields.some((field) => field.includes(term)));
  });
  if (filters.order)
    results.sort((left, right) => {
      const a = price(left);
      const b = price(right);
      if (a === null || b === null)
        return Number(a === null) - Number(b === null);
      return filters.order === "asc" ? a - b : b - a;
    });
  return results;
}
