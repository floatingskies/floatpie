import { PlusIcon } from "@/components/icons";
import { Section } from "@/components/section";

const questions = [
  {
    q: "Is this Bazzite?",
    a: "It is the Bazzite idea applied to a retrogaming machine on Aurora's base: the emulators, the ROM folders and the controller support belong in the image, not in a tutorial. Bazzite ships its own kernel, Steam and a Gaming Mode session for modern PC games; Floatpie keeps Aurora's kernel, Plasma and tooling and aims at emulation instead.",
  },
  {
    q: "Does Steam work on it?",
    a: "Not out of the box, and by design: there is no Steam, Lutris, Gamescope, MangoHud or Gamemode in the image. If you want Steam as well, install it as a Flatpak (`flatpak install flathub com.valvesoftware.Steam`). For a machine that boots straight into Steam, use Bazzite.",
  },
  {
    q: "How do the emulators get installed?",
    a: "Through flatpak's own preinstall list, read on first boot by flatpak-preinstall.service: RetroArch, EmulationStation-DE, RetroDECK, Flatseal and Warehouse. Nothing is baked into the image or the live ISO, they update like any other app, and a front-end you uninstall is not handed back to you.",
  },
  {
    q: "How do updates work?",
    a: "The image rebuilds daily on the latest channel and weekly on stable. Updates stage in the background and land on reboot, and the previous deployment stays on disk, so a bad boot is one entry in the boot menu away from being undone.",
  },
  {
    q: "Where do my ROMs go?",
    a: "In ~/ROMs/<system>, one folder per system, named the way EmulationStation-DE names it: nes, snes, gba, psx, and so on. Sixteen folders are created for every new account and all three front-ends scan them. An older account can create the same names with `mkdir -p ~/ROMs`. Nothing in the image ships or downloads games.",
  },
  {
    q: "Do I need a Vulkan-capable GPU?",
    a: "RetroDECK does, by design. RetroArch and EmulationStation-DE do not: if the machine has no Vulkan driver at all, Floatpie rewrites RetroArch's video driver to OpenGL once, on first login, and leaves the rest of your RetroArch config alone.",
  },
  {
    q: "Do my settings survive a rebase?",
    a: "/home is never touched, so your files, app settings and ROMs stay. The desktop theme is the exception on purpose: the colour scheme, Plasma style, decoration, icon theme, cursor and fonts are locked with immutable KConfig groups so an update or a Global Theme switch cannot put Breeze back. ujust floatpie-theme-light and floatpie-theme-dark switch variants, and floatpie-theme-unlock moves the locks aside if you want to change them by hand.",
  },
  {
    q: "What are the coloured mascots?",
    a: "The Floatpie slime comes in nineteen colourways: twelve solids, a rainbow and the lesbian, trans, bi, pan, nonbinary and ace flags, in the spirit of the different coloured Yoshis. The plymouth theme cycles through them and parades a row of minis along the loader, the Plasma login splash picks one per session, and every colour is also a plain PNG in /usr/share/pixmaps/floatpie/.",
  },
  {
    q: "Why do the panel and System Settings have custom icons?",
    a: "Because the Floatpie icon theme is Pixora and Pixelitos all the way down, with the names those two do not ship drawn in the same 16x16 pixel grid: battery levels, Wi-Fi, Bluetooth, media keys, arrows, dialog marks, view modes and the print/USB/SSD icons. Breeze is not in the inheritance chain any more, so a missing icon falls back to the generic hicolor artwork instead of turning into a Breeze icon.",
  },
  {
    q: "Is it slow on old hardware?",
    a: "The image is tuned for the opposite: Baloo file indexing is off, Plasma animations are instant, KWin's blur, contrast and window-open effects are off, NetworkManager-wait-online, ModemManager and cups-browsed are disabled, zram and earlyoom are configured, and tuned is the power engine. ujust floatpie-performance re-applies the per-user profile, and floatpie-performance-reset removes it.",
  },
  {
    q: "Why did my login screen go black before?",
    a: "Older builds truncated the login manager's config file and forced KWin's compositor backend. Both are gone: the greeter config is now a drop-in that never truncates the packaged file, and the only KWin setting is allow-tearing. CI fails if either old pattern comes back.",
  },
  {
    q: "Can I build my own?",
    a: "Yes. It is a BlueBuild repo: fork it, edit the feature files under recipes/features/, and run ./build-image.sh floatpie-stable.yml. The README documents the rules the overlay follows.",
  },
];

export function Faq() {
  return (
    <Section id="faq" eyebrow="FAQ" title="Questions worth answering once">
      <div className="border-[3px] border-line bg-surface">
        {questions.map((question) => (
          <details key={question.q} className="group border-b-2 border-line last:border-b-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-mono text-[11px] uppercase tracking-[0.06em] text-white marker:hidden hover:text-floatpie-cyan">
              {question.q}
              <PlusIcon className="h-4 w-4 shrink-0 text-fog transition-transform group-open:rotate-45" />
            </summary>
            <p className="max-w-3xl px-5 pb-5 text-base leading-relaxed text-fog">
              {question.a}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
