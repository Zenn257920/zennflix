import { byId } from "@/lib/data";
import EmptyState from "@/components/EmptyState";
export default async function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = byId(id);
  if (!t) return <div className="px-[4vw] pt-24"><EmptyState title="ဇာတ်ကား မတွေ့ပါ" /></div>;
  return (
    <div className="px-[4vw] pt-20">
      <div className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl bg-black" style={{ background: t.grad }}>
        <span className="grid h-20 w-20 place-items-center rounded-full bg-black/60 text-3xl">▶</span>
        <p className="absolute bottom-4 left-4 font-bold">{t.name}</p>
      </div>
      <p className="mt-4 text-sm text-zinc-400">Video မတင်ရသေးပါ — player structure ပဲ ရှိသေးတယ်။</p>
    </div>
  );
}
