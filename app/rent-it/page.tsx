import type { Metadata } from "next";
import { RentItCatalogNoScriptFallback } from "@/components/RentItCatalogNoScriptFallback";
import { RentItCatalogStats } from "@/components/RentItCatalogStats";
import { RentItLivePriceGuide } from "@/components/RentItLivePriceGuide";
import { RentItHowTo } from "@/components/RentItHowTo";
import { RentItBackLink, RentItInlineCta } from "@/components/rent-it-shared";
import { makeWhatsappLink } from "@/lib/rent-it-data";

export const metadata: Metadata = {
  title: "AFFT Rent It Series | Sabah Gear Rental",
  description:
    "Rent creator gear, camp lifestyle gear, premium camp furniture, ready-paired experience sets and tent systems for Sabah trips. WhatsApp AFFT for availability and setup advice.",
  alternates: {
    canonical: "/rent-it",
    languages: {
      en: "/rent-it",
      "zh-Hans": "/zh/rent-it",
      "x-default": "/rent-it",
    },
  },
  openGraph: {
    title: "AFFT Rent It Series | Sabah Gear Rental",
    description:
      "Premium outdoor gear, creator tools and tent experiences without owning the whole setup.",
    images: [
      {
        url: "/images/rent-it-creator-series-cover.webp",
        alt: "AFFT Rent It Creator Series cover",
      },
    ],
  },
};

export default function RentItLandingPage() {
  return (
    <main id="top" className="min-h-screen bg-[#10140F] text-white">
      <section className="mx-auto max-w-7xl px-6 py-6 md:px-10 md:py-20">
        <RentItBackLink />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#F3922B]">
              AFFT Rent It Series
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-6xl xl:text-7xl">
              USE THE BEST.
              <br />
              <span className="text-[#F3922B]">DON’T OWN IT.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/72 md:text-xl">
              Premium gear rental for your Sabah adventure. Pick up cameras,
              camping gear and outdoor furniture at Jesselton Quay, Kota
              Kinabalu.
            </p>

            <div className="mt-6 flex flex-wrap gap-2 sm:gap-4">
              <a
                href={makeWhatsappLink(
                  "Hi AFFT, I want help choosing from the Rent It Series.",
                )}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#F3922B] px-4 py-3 text-sm sm:px-8 sm:py-4 sm:text-base font-bold text-black"
              >
                WhatsApp AFFT
              </a>
              <a
                href="#gear-search"
                className="rounded-full border border-white/20 px-4 py-3 text-sm sm:px-8 sm:py-4 sm:text-base font-bold text-white"
              >
                Find gear ↓
              </a>
            </div>

            <div className="hidden lg:block">
              <RentItCatalogStats />
            </div>
          </div>

          <a
            href="#gear-search"
            className="relative block overflow-hidden rounded-[2rem]"
          >
            <img
              src="/images/rent-it/snow-peak-aero-cumulus-shell-tp-480-afft-field.webp"
              alt="Snow Peak Aero Cumulus Shell TP-480"
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 px-6 pb-5 pt-16 text-sm font-bold tracking-widest">
              SNOW PEAK · TP-480
            </span>
          </a>
        </div>
        <RentItLivePriceGuide />
        <RentItCatalogNoScriptFallback />
        <RentItHowTo />

        <div className="mt-16">
          <RentItInlineCta
            title="What are you planning in Sabah?"
            text="Tell AFFT your trip type, group size and dates. We can recommend the right product or bundle and confirm the final quotation."
            message="Hi AFFT, I need help choosing from the current Rent It catalog."
            secondaryHref="/"
            secondaryLabel="Back Home"
          />
        </div>
      </section>
    </main>
  );
}
