"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [
  { href: "/", label: "Home" },
  { href: "/search", label: "Search" },
  { href: "/library", label: "Library" },
  { href: "/profile", label: "Profile" },
];
export default function Nav() {
  const path = usePathname();
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center gap-8 bg-gradient-to-b from-black/85 to-transparent px-[4vw] py-4">
        <Link href="/" className="text-2xl font-black uppercase tracking-wide text-accent">
          Zenn<span className="text-white">Flix</span>
        </Link>
        <nav className="hidden gap-6 text-sm md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={path === l.href ? "font-bold" : "opacity-80 hover:opacity-100"}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex-1" />
        <Link href="/profile" aria-label="Profile" className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-amber-500 to-accent font-extrabold">Z</Link>
      </header>
      <nav className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full border border-white/10 bg-zinc-900/80 p-1.5 backdrop-blur-xl md:hidden">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={`rounded-full px-4 py-2 text-sm ${path === l.href ? "bg-white/15 font-bold" : "text-zinc-400"}`}>
            {l.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
