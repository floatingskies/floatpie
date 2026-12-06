import { ArrowRightIcon, DownloadIcon } from "@/components/icons";
import { Section } from "@/components/section";

export function Install() {
  return (
    <Section
      id="install"
      eyebrow="New game"
      title="One command, or one USB stick"
      lede="Floatpie is a bootable container. If you already run a Fedora Atomic desktop you can rebase into it in place; otherwise boot the live ISO and install it like any other Fedora."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <article className="min-w-0 border-[3px] border-line bg-surface p-6 pixel-shadow">
          <h3 className="text-sm text-white">Switch an existing system</h3>
          <p className="mt-3 text-base leading-relaxed text-fog">
            Works from Kinoite, Aurora or Bazzite. Rebasing replaces the system image
            and leaves <span className="font-mono text-[10px] text-white/85">/home</span>{" "}
            alone, ROMs included.
          </p>
          <pre className="mt-5 overflow-x-auto border-[3px] border-line bg-ink p-4 font-mono text-[10px] leading-[1.9] text-floatpie-cyan">
            <code>{`sudo bootc switch \\
  ghcr.io/floatingskies/floatpie:latest \\
  --enforce-container-sigpolicy
systemctl reboot`}</code>
          </pre>
          <p className="mt-4 text-base leading-relaxed text-fog/70">
            Use <span className="font-mono text-[10px]">:stable</span> instead of{" "}
            <span className="font-mono text-[10px]">:latest</span> for the weekly
            channel, or <span className="font-mono text-[10px]">:macbook</span> on a
            2012-2017 MacBook Air. Every channel is x86_64 only: Aurora DX publishes no
            arm64 image.
          </p>
        </article>

        <article className="min-w-0 border-[3px] border-line bg-surface p-6 pixel-shadow">
          <h3 className="text-sm text-white">Or start from the live ISO</h3>
          <p className="mt-3 text-base leading-relaxed text-fog">
            Boot it from a USB stick, try the desk and the emulator shelf, and pick{" "}
            <span className="text-white">Install to Disk</span>. Anaconda offers to
            enroll the Universal Blue Secure Boot key along the way.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://github.com/floatingskies/floatpie/releases"
              className="inline-flex items-center justify-center gap-2 border-[3px] border-white bg-white px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink pixel-shadow-sm transition-transform hover:translate-x-[3px] hover:translate-y-[3px] hover:border-floatpie-amber hover:bg-floatpie-amber hover:shadow-none"
            >
              <DownloadIcon className="h-4 w-4" />
              Download the ISO
            </a>
            <a
              href="https://github.com/floatingskies/floatpie#building-locally"
              className="inline-flex items-center justify-center gap-2 border-[3px] border-line px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-white/40"
            >
              Build it yourself
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-5 text-base leading-relaxed text-fog/70">
            Every ISO ships with a <span className="font-mono text-[10px]">-CHECKSUM</span>{" "}
            file and a cosign signature, and the images themselves are signed with the
            key in the repo.
          </p>
        </article>
      </div>
    </Section>
  );
}
