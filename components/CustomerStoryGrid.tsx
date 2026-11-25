import { customerStories, featuredCustomerStories, type CustomerStory } from "@/lib/customer-stories-data";
import { makeWhatsappLink } from "@/lib/rent-it-data";

export function CustomerStoryGrid({ zh = false, featured = false }: { zh?: boolean; featured?: boolean }) {
  const stories = featured ? featuredCustomerStories : customerStories;
  return <div className={`grid items-start gap-8 ${featured ? "lg:grid-cols-3" : "xl:grid-cols-2"}`}>
    {stories.map(story => <StoryCard key={story.slug} story={story} zh={zh} featured={featured} />)}
  </div>;
}

function StoryCard({ story, zh, featured }: { story: CustomerStory; zh: boolean; featured: boolean }) {
  const local = story[zh ? "zh" : "en"];
  const storyHref = `${zh ? "/zh" : ""}/customer-stories#${story.slug}`;
  return <article id={featured ? undefined : story.slug} className="scroll-mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
    <a href={featured ? storyHref : story.image} aria-label={featured ? local.title : local.imageAlt}>
      <img src={story.image} srcSet={local.paragraphs ? `${story.image.replace(".webp", "-640.webp")} 640w, ${story.image} 1280w` : undefined} sizes={featured ? "(min-width: 1024px) 33vw, 100vw" : "(min-width: 1280px) 50vw, 100vw"} alt={local.imageAlt} width={1280} height={960} loading="lazy" className="aspect-[4/3] w-full object-cover" />
    </a>
    <div className="p-6 md:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F3922B]">{local.eyebrow}</p>
      <h2 className={`mt-4 font-bold leading-tight ${featured ? "text-2xl" : "text-3xl md:text-4xl"}`}>{local.title}</h2>
      <p className="mt-5 leading-7 text-white/80">{local.text}</p>
      {!featured && <>
        {local.paragraphs?.map(paragraph => <p key={paragraph} className="mt-4 leading-7 text-white/75">{paragraph}</p>)}
        {!local.paragraphs && <p className="mt-4 leading-7 text-white/65">{local.detail}</p>}
        {story.photos && <div className="mt-6 grid gap-4 sm:grid-cols-2">{story.photos.map(photo => <figure key={photo.image} className="overflow-hidden rounded-2xl border border-white/10">
          <a href={photo.image}><img src={photo.image.replace(".webp", "-640.webp")} alt={photo[zh ? "zh" : "en"]} width={640} height={480} loading="lazy" className="aspect-[4/3] w-full object-cover" /></a>
          <figcaption className="p-4 text-sm leading-6 text-white/65">{photo[zh ? "zh" : "en"]}</figcaption>
        </figure>)}</div>}
        {local.planningNote && <p className="mt-6 rounded-2xl border border-[#F3922B]/20 bg-[#F3922B]/5 p-4 text-sm leading-6 text-white/70">{local.planningNote}</p>}
      </>}
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={featured ? storyHref : local.href} className="rounded-full border border-white/25 px-5 py-3 text-sm font-bold">{featured ? (zh ? "阅读真实案例" : "Read the Story") : local.cta}</a>
        <a href={makeWhatsappLink(local.whatsappText)} target="_blank" rel="noreferrer" className="rounded-full bg-[#F3922B] px-5 py-3 text-sm font-bold text-black">{local.whatsappLabel}</a>
      </div>
    </div>
  </article>;
}
