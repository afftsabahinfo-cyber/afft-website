import { CustomerStoryGrid } from "@/components/CustomerStoryGrid";
import type { Metadata } from "next";
import {
  ZhPageFinalCta,
  ZhSectionHeading,
  ZhSiteFooter,
  ZhSiteTopNav,
} from "@/components/ZhPageSections";
import { makeWhatsappLink } from "@/lib/rent-it-data";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "AFFT 真实案例 | 中文 Customer Stories",
  description:
    "看 AFFT 沙巴真实行程：神山景观露营与私人包车、Daralamas 河谷，以及四人 Kinabalu ATV 体验。真实照片与 WhatsApp 行程询问。",
  alternates: {
    canonical: "/zh/customer-stories",
    languages: {
      en: "/customer-stories",
      "zh-Hans": "/zh/customer-stories",
      "x-default": "/customer-stories",
    },
  },
};

export default function ZhCustomerStoriesPage() {
  return (
    <main lang="zh-Hans" className="min-h-screen bg-[#10140F] text-white">
      <section className="px-6 py-8 md:px-10">
        <div className="mx-auto max-w-7xl">
          <ZhSiteTopNav />

          <div className="max-w-4xl py-20 md:py-28">
            <p className="mb-6 inline-block rounded-full border border-white/20 bg-white/5 px-5 py-2 text-sm">
              真实案例
            </p>
            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              让客人看见 AFFT 实际落地后的样子。
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
              中文旅客不只需要看套餐名称，更需要知道真实营地、包车和路线到底是什么感觉。
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10">
        <ZhSectionHeading
          small="Customer Stories"
          big="真实营地、神山景色，还有河谷与 ATV 的一天。"
        />

        <CustomerStoryGrid zh />

        <div className="mt-16">
          <ZhPageFinalCta
            title="看到适合你的案例了吗？"
            text="发送你喜欢的案例、日期、人数和需求给 AFFT，我们会帮你看实际安排。"
            message="你好 AFFT，我看到真实案例，想了解适合我的沙巴安排。"
            buttonLabel="WhatsApp 询问 AFFT"
          />
        </div>
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-7">
          <h2 className="text-2xl font-bold">已经体验过 AFFT？</h2>
          <p className="mt-3 text-white/70">欢迎分享真实意见与照片。AFFT 会先取得同意才公开，并且不会制造评价。</p>
          <TrackedLink eventName="review_request" eventParams={{ language: "zh" }} href={makeWhatsappLink("你好 AFFT，我已经完成 AFFT 体验，想分享真实意见或照片。")} target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-full border border-white/15 px-6 py-3 font-bold">分享意见</TrackedLink>
        </div>
      </section>

      <ZhSiteFooter />
    </main>
  );
}
