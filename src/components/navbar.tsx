import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/produtos", label: "Produtos" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-black bg-brand-cream/95 backdrop-blur supports-[backdrop-filter]:bg-brand-cream/85">
      <div className="container flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-xl border-2 border-black bg-brand-yellow shadow-[2px_2px_0_0_#000]">
            <Image
              src="/images/brand/logo-badge.png"
              alt="SuplementAI"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </span>
          <span className="text-base font-extrabold tracking-tight">
            Suplement<span className="text-brand-pink">AI</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-bold text-foreground/80 transition-colors hover:bg-brand-sky/60 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
