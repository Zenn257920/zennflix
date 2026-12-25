import Link from "next/link";
import type { Title } from "@/lib/data";
export default function PosterCard({ title }: { title: Title }) {
  return (
    <Link href={`/title/${title.id}`} className="w-36 shrink-0 sm:w-44">
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl" style={{ background: title.grad }}>
        <span className="absolute inset-0 grid place-items-center text-6xl font-black text-white/25">{title.glyph}</span>
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-8 font-bold">{title.name}</span>
      </div>
      <p className="mt-2 truncate text-sm font-semibold">{title.name}</p>
      <p className="text-xs text-zinc-400">{title.year}{title.type === "Series" ? ` · ${title.dur}` : ""}</p>
    </Link>
  );
}
