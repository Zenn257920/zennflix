export default function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-white/15 bg-card/60 px-6 py-14 text-center">
      <div>
        <p className="text-lg font-bold">{title}</p>
        {hint && <p className="mt-2 text-sm text-zinc-400">{hint}</p>}
      </div>
    </div>
  );
}
