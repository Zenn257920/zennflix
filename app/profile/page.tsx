const menu = ["Account", "Subscription", "Downloads", "Notifications", "Settings", "Help"];
export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-xl px-[4vw] pb-10 pt-24">
      <div className="flex items-center gap-4">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-amber-500 to-accent text-2xl font-black">Z</div>
        <div>
          <h1 className="text-2xl font-black">Profile</h1>
          <p className="text-sm text-zinc-400">Sign in မလုပ်ရသေးပါ</p>
        </div>
      </div>
      <div className="mt-8 overflow-hidden rounded-2xl bg-card">
        {menu.map((m) => (
          <button key={m} className="flex w-full items-center justify-between border-b border-white/5 px-5 py-4 text-left last:border-0 hover:bg-white/5">
            <span>{m}</span><span className="text-zinc-500">›</span>
          </button>
        ))}
      </div>
      <button className="mt-6 w-full rounded-xl bg-white py-3 font-extrabold text-black">Sign In</button>
    </div>
  );
}
