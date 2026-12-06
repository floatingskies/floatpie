import { ArrowDownIcon, GithubIcon } from "@/components/icons";
import { asset } from "@/lib/asset";

const hud = [
  { label: "Front-ends", value: "03" },
  { label: "ROM folders", value: "16" },
  { label: "Mascots", value: "19" },
  { label: "Steam", value: "00" },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-pixel-grid opacity-70" />
        <div className="absolute inset-0 bg-scanlines opacity-20" />
        <div className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,var(--color-floatpie-cyan),var(--color-floatpie-blue),var(--color-floatpie-violet),var(--color-floatpie-pink),var(--color-floatpie-amber),var(--color-floatpie-green))]" />
        <div className="absolute -left-20 top-24 h-64 w-64 bg-floatpie-violet/15 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute -right-16 top-48 h-48 w-48 bg-floatpie-pink/15 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 px-5 pb-12 pt-14 text-center sm:px-6 md:pb-16 md:pt-20">
        <p className="border-2 border-line bg-surface px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.26em] text-floatpie-cyan">
          Aurora DX · Plasma 6 · pixel desk
        </p>

        <img
          src={asset("/brand/logo.png")}
          alt="Floatpie, the rainbow pixel-art slime mascot"
          width={462}
          height={480}
          className="h-32 w-auto md:h-44"
        />

        <h1 className="text-pixel text-3xl text-white sm:text-4xl md:text-5xl">
          <span className="text-gradient">Floatpie</span>
        </h1>

        <p className="max-w-2xl text-balance text-lg leading-relaxed text-fog md:text-xl">
          A retrogaming desk built on Aurora. RetroArch, EmulationStation-DE and
          RetroDECK install themselves on first boot, <span className="text-white">~/ROMs</span>{" "}
          is already laid out per system, pads and the TV remote report in, an old
          machine without Vulkan gets an OpenGL fallback instead of a black window,
          and the Plasma underneath is a locked pixel-art theme.
        </p>

        <div className="flex w-full flex-col justify-center gap-3 pt-2 sm:w-auto sm:flex-row">
          <a
            href="#install"
            className="inline-flex items-center justify-center gap-2 border-[3px] border-floatpie-cyan bg-floatpie-cyan px-6 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink pixel-shadow-sm transition-transform hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none active:bg-floatpie-blue"
          >
            Press start
            <ArrowDownIcon className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/floatingskies/floatpie"
            className="inline-flex items-center justify-center gap-2 border-[3px] border-line bg-surface px-6 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white pixel-shadow-sm transition-transform hover:translate-x-[3px] hover:translate-y-[3px] hover:border-floatpie-pink hover:shadow-none"
          >
            <GithubIcon className="h-4 w-4" />
            Open the cart
          </a>
        </div>

        <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-fog/60">
          Free · MIT · rebuilt daily from Aurora&apos;s latest channel
        </p>

        <dl className="mt-4 grid w-full max-w-2xl grid-cols-2 gap-2 sm:grid-cols-4">
          {hud.map((stat) => (
            <div
              key={stat.label}
              className="border-[3px] border-line bg-surface px-3 py-2 text-left"
            >
              <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-fog/60">
                {stat.label}
              </dt>
              <dd className="font-display text-base text-floatpie-cyan">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto w-full max-w-5xl px-5 pb-16 sm:px-6 md:pb-24">
        <div className="border-[3px] border-line bg-surface p-2 pixel-shadow">
          <div className="flex items-center gap-1.5 border-b-[3px] border-line px-2 pb-2">
            <span className="h-2.5 w-2.5 bg-floatpie-pink" />
            <span className="h-2.5 w-2.5 bg-floatpie-amber" />
            <span className="h-2.5 w-2.5 bg-floatpie-green" />
            <span className="ml-2 font-mono text-[8px] uppercase tracking-[0.18em] text-fog/70">
              floatpie · Plasma 6 · Sunset Hills
            </span>
          </div>
          <div className="relative mt-2 overflow-hidden border-[3px] border-line">
            <img
              src={asset("/wallpapers/sunset-hills.jpg")}
              alt="Sunset Hills, the wallpaper and desktop Floatpie ships"
              width={1600}
              height={900}
              className="aspect-[16/9] w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-scanlines opacity-40" />
            <p className="absolute bottom-3 left-3 border-2 border-line bg-ink/85 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-floatpie-cyan">
              1UP · pixel theme locked
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
