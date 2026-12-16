"use client";

import Link from "next/link";
import { useRentItLiveCatalog } from "./RentItLiveCatalogProvider";

const featured = [
  "snow-peak-land-lock-x-tp-672",
  "snow-peak-aero-cumulus-shell-tp-480",
];
export function RentItPicks({
  zh,
  tentsOnly = false,
}: {
  zh: boolean;
  tentsOnly?: boolean;
}) {
  const { activeProducts, loading } = useRentItLiveCatalog();
  if (loading) return null;
  // The catalog provider returns active products in newest-first order.
  const arrivals = activeProducts
    .filter((p) => !featured.includes(p.slug))
    .slice(0, 2)
    .map((p) => p.slug);
  const collections = [
    { label: zh ? "旗舰帐篷" : "Featured gear", slugs: featured },
    { label: zh ? "新到装备" : "New arrivals", slugs: arrivals },
  ];
  return (
    <div className={tentsOnly ? "" : "mt-10 grid gap-8 lg:grid-cols-2"}>
      {collections.slice(0, tentsOnly ? 1 : 2).map(({ label, slugs }) => {
        const items = activeProducts.filter((p) => slugs.includes(p.slug));
        if (!items.length) return null;
        return (
          <section key={label}>
            <h2 className="mb-4 text-2xl font-bold">{label}</h2>
            <div className="grid grid-cols-2 gap-3">
              {items.map((p) => (
                <Link
                  key={p.slug}
                  href={(zh ? "/zh" : "") + "/rent-it/" + p.slug}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/5 hover:border-[#F3922B]"
                >
                  {p.image && (
                    <img
                      src={p.image}
                      alt={p.altText || p.officialName}
                      loading="lazy"
                      className={
                        "aspect-[4/3] w-full bg-white " +
                        (slugs === featured
                          ? "object-cover"
                          : "object-contain p-2")
                      }
                    />
                  )}
                  <span className="flex-1 break-words p-3 text-sm font-bold md:p-5 md:text-base">
                    {p.officialName}
                  </span>
                  <span className="px-3 pb-4 text-sm font-bold text-[#F3922B] md:px-5">
                    {p.publicPrice} ↗
                  </span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
