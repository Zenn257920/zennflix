import type { Title } from "@/lib/data";
import PosterCard from "./PosterCard";
import EmptyState from "./EmptyState";
export default function Row({ heading, items }: { heading: string; items: Title[] }) {
  return (
    <section className="px-[4vw] py-5">
      <h2 className="mb-4 text-xl font-bold">{heading}</h2>
      {items.length === 0 ? (
        <EmptyState title="ဘာမှ မရှိသေးပါ" hint="ဇာတ်ကားတွေ တင်ပြီးရင် ဒီမှာ ပေါ်လာမယ်။" />
      ) : (
        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
          {items.map((t) => <PosterCard key={t.id} title={t} />)}
        </div>
      )}
    </section>
  );
}
