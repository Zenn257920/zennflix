import { byId, heroIds, trendingIds, recentIds, myanmarIds, top10Ids, continueWatching, type Title } from "@/lib/data";
import Row from "@/components/Row";
import EmptyState from "@/components/EmptyState";
import Link from "next/link";
const pick = (ids: string[]) => ids.map(byId).filter(Boolean) as Title[];
export default function Home() {
  const hero = pick(heroIds)[0];
  return (
    <>
      <section className="relative flex min-h-[70vh] items-end overflow-hidden px-[4vw] pb-16 pt-28"
        style={{ background: hero?.grad ?? "linear-gradient(135deg,#18181b,#27272a 55%,#450a0a)" }}>
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-black/40" />
        <div className="relative max-w-2xl">
          {hero ? (
            <>
              <p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-gold">#1 in Myanmar Today</p>
              <h1 className="text-5xl font-black uppercase leading-none sm:text-7xl">{hero.name}</h1>
              <p className="mt-4 leading-relaxed text-zinc-300">{hero.desc}</p>
              <div className="mt-6 flex gap-3">
                <Link href={`/watch/${hero.id}`} className="rounded-lg bg-white px-8 py-3 font-extrabold text-black">▶ Play</Link>
                <Link href={`/title/${hero.id}`} className="rounded-lg bg-zinc-500/50 px-6 py-3 font-bold backdrop-blur">More Info</Link>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-5xl font-black uppercase leading-none sm:text-7xl">ZennFlix</h1>
              <p className="mt-4 text-zinc-300">ဇာတ်ကားတွေ မတင်ရသေးပါ။</p>
            </>
          )}
        </div>
      </section>
      <section className="px-[4vw] py-5">
        <h2 className="mb-4 text-xl font-bold">Continue Watching</h2>
        {continueWatching.length === 0
          ? <EmptyState title="ကြည့်လက်စ မရှိသေးပါ" hint="ဇာတ်ကားကြည့်ပြီးရင် ဒီမှာ ဆက်ကြည့်လို့ရမယ်။" />
          : null}
      </section>
      <Row heading="Trending Now" items={pick(trendingIds)} />
      <Row heading="Top 10 in Myanmar Today" items={pick(top10Ids)} />
      <Row heading="မြန်မာဇာတ်ကားများ · Myanmar Picks" items={pick(myanmarIds)} />
      <Row heading="Recently Added" items={pick(recentIds)} />
    </>
  );
}
