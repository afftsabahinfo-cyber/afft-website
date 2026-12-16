export function RentItHowTo({ zh = false }: { zh?: boolean }) {
  const steps = zh
    ? [
        ["选装备", "用名称、品牌或型号搜索，打开详情查看随附配件。"],
        [
          "确认日期",
          "通过 WhatsApp 发来日期、天数和数量。我们会确认库存、租金和押金。",
        ],
        [
          "到店取还",
          "到亚庇 Jesselton Quay 的 AFFT.club 签约、付款并了解操作方式。按约定时间归还装备和配件。",
        ],
      ]
    : [
        [
          "Choose your gear",
          "Search by name, brand or model. Open the details to check included accessories.",
        ],
        [
          "Check your dates",
          "WhatsApp your dates, duration and quantity. We’ll confirm availability, rental fees and the deposit.",
        ],
        [
          "Collect in Kota Kinabalu",
          "Sign and pay at AFFT.club, Jesselton Quay. We’ll show you how to use the gear. Return it with all accessories at the agreed time.",
        ],
      ];
  const questions = zh
    ? [
        [
          "押金何时退还？",
          "报价会列出押金金额。归还时我们会检查装备和配件，确认状况后安排退款。到账时间视付款方式而定。",
        ],
        [
          "可以邮寄或送到营地吗？",
          "一般装备到店自取，不提供邮寄。大型帐篷运输或营地搭建请提前提供地点，另行确认安排与费用。",
        ],
        [
          "租几天怎么算？",
          "请发来取还日期和时间，我们会按装备和租期确认总价。",
        ],
      ]
    : [
        [
          "When is my deposit refunded?",
          "Your quote specifies the deposit. We process the refund after checking the gear and accessories on return. Processing time depends on your payment method.",
        ],
        [
          "Can you send gear to me?",
          "Standard rentals are collected in person. We do not ship by post. For large tents or campsite setup, share your location first so we can confirm transport and fees.",
        ],
        [
          "How much for several days?",
          "Send your pickup and return dates and times for a quote covering your full rental period.",
        ],
      ];
  return (
    <section className="mt-14 border-t border-white/15 pt-10">
      <h2 className="text-3xl font-bold">{zh ? "怎样租借" : "How to rent"}</h2>
      <ol className="my-7 grid gap-4 md:grid-cols-3">
        {steps.map(([title, text], i) => (
          <li
            key={title}
            className="rounded-3xl bg-[#FFF7EA] p-6 text-[#1F1B16]"
          >
            <span className="font-bold text-[#734C24]">0{i + 1}</span>
            <h3 className="my-2 text-xl font-bold">{title}</h3>
            <p className="leading-7">{text}</p>
          </li>
        ))}
      </ol>
      <h2 className="mb-4 mt-12 text-3xl font-bold">
        {zh ? "押金与常见问题" : "Deposit & rental FAQ"}
      </h2>
      {questions.map(([title, text]) => (
        <details key={title} className="border-b border-white/15">
          <summary className="cursor-pointer py-5 font-bold hover:text-[#F3922B]">
            {title}
          </summary>
          <p className="max-w-3xl pb-5 leading-7 text-white/80">{text}</p>
        </details>
      ))}
    </section>
  );
}
