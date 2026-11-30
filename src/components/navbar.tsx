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
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/images/brand/logo-badge.png"
            alt="SuplementAI"
            width={52}
            height={52}
            sizes="(max-width: 640px) 44px, 52px"
            className="h-11 w-11 shrink-0 rounded-2xl object-contain sm:h-[52px] sm:w-[52px]"
            priority
          />
          <span className="text-2xl font-black tracking-tight text-slate-950 sm:text-[26px]">
            Suplement
            <span className="relative text-[#2F64D6]">
              AI
              <span
                aria-hidden="true"
                className="absolute -right-1.5 top-0.5 h-1.5 w-1.5 rounded-full bg-[#F14E95]"
              />
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-0.5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${link.href === "/" ? "hidden sm:inline-flex" : "inline-flex"} rounded-full px-1.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 sm:px-3 sm:text-sm`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
