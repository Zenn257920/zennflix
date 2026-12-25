import { byId } from "@/lib/data";
import EmptyState from "@/components/EmptyState";
import Link from "next/link";
export default async function TitlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = byId(id);
  if (!t) return <div className="px-[4vw] pt-24"><EmptyState title="ဇာတ်ကား မတွေ့ပါ" /></div>;
  return (
    <div className="pb-10">
      <section className="relative flex min-h-[55vh] items-end px-[4vw] pb-12 pt-28" style={{ background: t.grad }}>
        <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent" />
        <div className="relative">
          <h1 className="text-4xl font-black uppercase sm:text-6xl">{t.name}</h1>
          <p className="mt-3 text-zinc-200">{t.year} · {t.genre} · {t.dur} · IMDb {t.rating}</p>
          <div className="mt-6 flex gap-3">
            <Link href={`/watch/${t.id}`} className="rounded-lg bg-white px-8 py-3 font-extrabold text-black">▶ Play</Link>
            <button className="rounded-lg bg-zinc-500/50 px-6 py-3 font-bold">+ My List</button>
          </div>
        </div>
      </section>
      <p className="max-w-3xl px-[4vw] pt-6 leading-relaxed text-zinc-300">{t.desc}</p>
    </div>
  );
}
