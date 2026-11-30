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
          <Image
            src="/images/brand/logo-badge.png"
            alt="SuplementAI"
            width={48}
            height={48}
            sizes="(max-width: 640px) 44px, 48px"
            className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
            priority
          />
          <span className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
            Suplement
            <span className="text-[#2F64D6]">AI</span>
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
