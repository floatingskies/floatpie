import { GithubIcon } from "@/components/icons";
import { asset } from "@/lib/asset";

const links = [
  { href: "#games", label: "Games" },
  { href: "#desktop", label: "Desktop" },
  { href: "#kit", label: "Kit" },
  { href: "#cheats", label: "Cheats" },
  { href: "#install", label: "Install" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-line bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={asset("/brand/mark.png")} alt="" width={32} height={32} className="h-9 w-9" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-white">
            Floatpie
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-fog transition-colors hover:text-floatpie-cyan"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/floatingskies/floatpie"
            aria-label="Floatpie on GitHub"
            className="inline-flex items-center gap-2 border-[3px] border-line px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fog transition-colors hover:border-white/30 hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Source</span>
          </a>
          <a
            href="#install"
            className="border-[3px] border-floatpie-violet bg-floatpie-violet px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-floatpie-pink hover:border-floatpie-pink"
          >
            Get it
          </a>
        </div>
      </div>
    </header>
  );
}
