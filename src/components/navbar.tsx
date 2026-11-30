import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/produtos", label: "Produtos" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 shadow-[0_6px_16px_-8px_rgba(15,23,42,0.25)]">
            <Image
              src="/images/brand/logo-badge.png"
              alt="SuplementAI"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </span>
          <span className="text-base font-extrabold tracking-tight text-slate-950">
            Suplement
            <span className="bg-gradient-to-r from-[#F14E95] to-[#2F64D6] bg-clip-text text-transparent">
              AI
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
