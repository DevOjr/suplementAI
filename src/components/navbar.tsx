import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/produtos", label: "Produtos" },
  { href: "/comparador", label: "Comparar" },
  { href: "/ofertas", label: "Ofertas" },
  { href: "/agentes-ia", label: "Espec-IA-listas" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 hidden md:block border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="container flex h-14 items-center justify-between gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/images/brand/logo-suplementai.svg"
            alt="SuplementAI"
            width={603}
            height={257}
            sizes="(max-width: 640px) 132px, 160px"
            className="h-10 w-auto shrink-0 object-contain sm:h-[52px]"
            priority
          />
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
