"use client";
import { useMemo, useState } from "react";
import { titles } from "@/lib/data";
import PosterCard from "@/components/PosterCard";
import EmptyState from "@/components/EmptyState";
const genres = ["All", "Action", "Drama", "Romance", "Comedy", "Thriller", "Horror", "Documentary", "Animation"];
export default function SearchPage() {
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("All");
  const results = useMemo(() => titles.filter((t) =>
    (genre === "All" || t.genre === genre) &&
    (t.name.toLowerCase().includes(q.toLowerCase()) || t.my.includes(q))), [q, genre]);
  return (
    <div className="px-[4vw] pb-10 pt-24">
      <h1 className="text-3xl font-black">Search</h1>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ဇာတ်ကားနာမည် ရှာပါ…"
        className="mt-5 w-full rounded-xl border border-white/10 bg-card px-4 py-3 outline-none focus:border-white/40" />
      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto">
        {genres.map((g) => (
          <button key={g} onClick={() => setGenre(g)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm ${genre === g ? "bg-white font-bold text-black" : "bg-white/10"}`}>{g}</button>
        ))}
      </div>
      <div className="mt-8">
        {results.length === 0
          ? <EmptyState title="ရှာတွေ့တာ မရှိပါ" hint="ဇာတ်ကားတွေ တင်ပြီးရင် ဒီမှာ ရှာလို့ရမယ်။" />
          : <div className="flex flex-wrap gap-4">{results.map((t) => <PosterCard key={t.id} title={t} />)}</div>}
      </div>
    </div>
  );
}
