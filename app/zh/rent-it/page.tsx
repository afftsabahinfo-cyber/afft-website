import type { Metadata } from "next";
import { RentItCatalogNoScriptFallback } from "@/components/RentItCatalogNoScriptFallback";
import { RentItLivePriceGuide } from "@/components/RentItLivePriceGuide";
import { RentItHowTo } from "@/components/RentItHowTo";
import { ZhWhatsAppEnquiryBuilder } from "@/components/ZhWhatsAppEnquiryBuilder";
import {
  ZhPageFinalCta,
  ZhSiteFooter,
  ZhSiteTopNav,
} from "@/components/ZhPageSections";
import { makeWhatsappLink } from "@/lib/rent-it-data";

export const metadata: Metadata = {
  title: "AFFT Rent It 中文目录 | 沙巴装备租借",
  description:
    "AFFT Rent It 中文页面，包含创作者设备、露营生活装备、高级露营家具、体验组合和帐篷体验系列。通过 WhatsApp 查询可用数量和适合组合。",
  alternates: {
    canonical: "/zh/rent-it",
    languages: {
      en: "/rent-it",
      "zh-Hans": "/zh/rent-it",
      "x-default": "/rent-it",
    },
  },
};

export default function ZhRentItPage() {
  return (
    <main
      id="top"
      lang="zh-Hans"
      className="min-h-screen bg-[#10140F] text-white"
    >
      <section className="px-6 py-8 md:px-10">
        <div className="mx-auto max-w-7xl">
          <ZhSiteTopNav />

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#F3922B]">
                AFFT Rent It Series
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-6xl xl:text-7xl">
                好装备，
                <br />
                <span className="text-[#F3922B]">不一定要拥有。</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72 md:text-xl">
                从旅行摄影到神山露营，挑好装备，到亚庇 Jesselton Quay
                取件，轻松出发。
              </p>

              <div className="mt-6 flex flex-wrap gap-2 sm:gap-4">
                <a
                  href={makeWhatsappLink(
                    "你好 AFFT，我想了解 Rent It 装备租借。",
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#F3922B] px-4 py-3 text-sm sm:px-8 sm:py-4 sm:text-base font-bold text-black"
                >
                  WhatsApp 询问 Rent It
                </a>
                <a
                  href="#gear-search"
                  className="rounded-full border border-white/20 px-4 py-3 text-sm sm:px-8 sm:py-4 sm:text-base font-bold text-white"
                >
                  查找装备 ↓
                </a>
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
          <RentItLivePriceGuide locale="zh-Hans" />
          <RentItCatalogNoScriptFallback locale="zh-Hans" />
          <RentItHowTo zh />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <ZhWhatsAppEnquiryBuilder
          title="不知道应该租什么？"
          text="把你的行程、人数、拍摄需求或露营风格发给 AFFT，我们会建议更合适的 Rent It 组合。"
          defaultService="Rent It 装备租借"
          defaultInterest="创作者设备、露营装备、Helinox、Snow Peak 或帐篷体验"
          services={[
            { label: "Rent It", value: "Rent It 装备租借" },
            { label: "创作者设备", value: "Creator Series" },
            { label: "露营生活装备", value: "Camp Lifestyle Series" },
            { label: "高级露营家具", value: "Premium Camp Series" },
            { label: "体验组合", value: "Experience Set Series" },
            { label: "帐篷体验", value: "Tent Experience Series" },
          ]}
        />
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10">
        <ZhPageFinalCta
          title="想确认装备可用性？"
          text="发送日期、租借天数、用途和想看的装备给 AFFT，我们会通过 WhatsApp 回复。"
          message="你好 AFFT，我想确认 Rent It 装备可用性。"
          buttonLabel="WhatsApp 查询 Rent It"
        />
      </section>

      <ZhSiteFooter />
    </main>
  );
}
