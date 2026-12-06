import { GithubIcon } from "@/components/icons";
import { asset } from "@/lib/asset";

const links = [
  { href: "https://github.com/floatingskies/floatpie", label: "Repository" },
  { href: "https://github.com/floatingskies/floatpie/releases", label: "Releases" },
  { href: "https://docs.getaurora.dev", label: "Aurora docs" },
  { href: "https://bazzite.gg", label: "Bazzite" },
  { href: "https://blue-build.org", label: "BlueBuild" },
];

export function Footer() {
  return (
    <footer className="border-t-[3px] border-line bg-surface/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <img src={asset("/brand/mark.png")} alt="" width={28} height={28} className="h-7 w-7" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-white">
              Floatpie
            </span>
          </div>
          <p className="mt-4 text-base leading-relaxed text-fog">
            A personal remix of Aurora DX, built with BlueBuild and signed with cosign.
            An unofficial project, not affiliated with Universal Blue, KDE or the Fedora
            Project.
          </p>
        </div>

        <nav aria-label="Elsewhere" className="flex flex-col gap-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-fog transition-colors hover:text-floatpie-cyan"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="https://github.com/floatingskies/floatpie"
          className="inline-flex h-11 w-11 items-center justify-center border-[3px] border-line text-fog transition-colors hover:border-floatpie-cyan hover:text-white"
          aria-label="Floatpie on GitHub"
        >
          <GithubIcon />
        </a>
      </div>
      <div className="border-t-2 border-line px-5 py-4 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-fog/60 sm:px-6">
        MIT licensed · Next.js + Tailwind, the way Aurora and Bazzite build theirs
      </div>
    </footer>
  );
}
