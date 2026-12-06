import { ArrowRightIcon, GithubIcon } from "@/components/icons";
import { asset } from "@/lib/asset";

export function Cta() {
  return (
    <section id="get" className="border-t-[3px] border-line py-14 md:py-18">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="relative overflow-hidden border-[3px] border-line bg-surface-2 p-8 pixel-shadow md:p-10">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,var(--color-floatpie-cyan),var(--color-floatpie-violet),var(--color-floatpie-pink),var(--color-floatpie-amber))]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-pixel-grid opacity-50"
          />

          <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-5">
              <img
                src={asset("/brand/mark.png")}
                alt=""
                width={56}
                height={56}
                className="hidden h-14 w-14 sm:block"
              />
              <div>
                <h2 className="text-balance text-lg text-white md:text-xl">Take it for a spin</h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-fog">
                  Rebase an existing Fedora Atomic desktop in one command, or boot the
                  live ISO from a USB stick and try the desk first. Both take a few
                  minutes and leave your home directory, and your ROMs, alone.
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="#install"
                className="inline-flex items-center justify-center gap-2 border-[3px] border-floatpie-cyan bg-floatpie-cyan px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink pixel-shadow-sm transition-transform hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
              >
                Press start
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/floatingskies/floatpie"
                className="inline-flex items-center justify-center gap-2 border-[3px] border-line bg-ink px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-floatpie-pink"
              >
                <GithubIcon className="h-4 w-4" />
                Star on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
