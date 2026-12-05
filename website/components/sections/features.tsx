import {
  CartridgeIcon,
  GamepadIcon,
  LayersIcon,
  MonitorIcon,
  ShieldIcon,
  TerminalIcon,
} from "@/components/icons";
import { Section } from "@/components/section";

const features = [
  {
    icon: CartridgeIcon,
    title: "The emulators are already there",
    body: "RetroArch, EmulationStation-DE and RetroDECK install themselves on first boot through flatpak's own preinstall API. Nothing is baked into the image, so they update like any other app and stay uninstalled if you remove them.",
    detail:
      "org.libretro.RetroArch · org.es_de.emulationstation-de · net.retrodeck.retrodeck",
    accent: "text-floatpie-cyan",
    rule: "from-floatpie-cyan/80 to-floatpie-blue/20",
  },
  {
    icon: GamepadIcon,
    title: "Pads just work",
    body: "Aurora's base already carries Universal Blue's prebuilt controller akmods, so the Xbox wireless dongle driver is matched to the shipped kernel. Generic USB gamepads get real udev rules, Input Remapper is enabled for per-device mappings, and AntiMicroX covers pads that report no layout at all.",
    detail: "kmod-xone · game-devices-udev · input-remapper · antimicrox",
    accent: "text-floatpie-pink",
    rule: "from-floatpie-pink/80 to-floatpie-violet/20",
  },
  {
    icon: MonitorIcon,
    title: "The desktop is part of the look",
    body: "Not Plasma with a wallpaper on top: Floatpie ships its own pixel Plasma style, square Aurorae frames, a light and a dark variant, Pixeloid fonts, Pixora and Pixelitos icons with the gaps drawn in the same pixel grid, and a plymouth and login splash that share the boot's loader. Breeze is not in the fallback chain at all.",
    detail: "Floatpie · FloatpieLight · Pixeloid · Pixora · Pixelitos",
    accent: "text-floatpie-amber",
    rule: "from-floatpie-amber/80 to-floatpie-pink/20",
  },
  {
    icon: LayersIcon,
    title: "Nineteen mascots, not one",
    body: "The slime has a whole Yoshi stable behind it: green, red, orange, yellow, lime, cyan, teal, blue, purple, pink, white and gray, a rainbow, and the lesbian, trans, bi, pan, nonbinary and ace flag variants. The boot splash cycles through them and parades a row of minis along the loader; the login splash picks one per session. They are also shipped as plain images you can use anywhere.",
    detail: "/usr/share/pixmaps/floatpie/logo-*.png · /usr/share/floatpie/mascots/",
    accent: "text-floatpie-green",
    rule: "from-floatpie-green/80 to-floatpie-cyan/20",
  },
  {
    icon: TerminalIcon,
    title: "Quiet by default",
    body: "The file indexer is off, Plasma's animations are instant, KWin's blur and window-open effects are off, and boot no longer waits for a network that nothing needs. No PackageKit refresh loop, no modem daemon on a desk machine. `ujust floatpie-performance --reset` puts all of it back if you disagree.",
    detail: "baloo off · effects off · no wait-online · ujust floatpie-performance",
    accent: "text-floatpie-blue",
    rule: "from-floatpie-blue/80 to-floatpie-violet/20",
  },
  {
    icon: ShieldIcon,
    title: "Still an Aurora, still signed",
    body: "Everything Aurora gives you is intact: signed images, atomic updates, bootable rollbacks, Secure Boot enrollment, ujust recipes and the whole Universal Blue toolbox. stable follows Aurora weekly, latest daily, and macbook carries the Broadcom and FaceTime HD drivers for 2012-2017 Airs.",
    detail: "cosign · bootc · rpm-ostree rollback · floatpie:{stable,latest,macbook}",
    accent: "text-floatpie-violet",
    rule: "from-floatpie-violet/80 to-floatpie-blue/20",
  },
];

export function Features() {
  return (
    <Section
      id="desktop"
      eyebrow="What you get"
      title="A retrogaming desk that looks the part"
      lede="Floatpie is a thin overlay on Aurora DX, but not a skin on top of stock Plasma: the theme, the icons, the fonts, the splashes and the default wallpaper are the image's, and they are locked so an update cannot quietly turn the desk back into Breeze."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, body, detail, accent, rule }) => (
          <article
            key={title}
            className="group relative overflow-hidden rounded-3xl border border-line bg-surface/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-surface-2/70 hover:shadow-2xl hover:shadow-floatpie-violet/10"
          >
            <div
              aria-hidden="true"
              className={`absolute inset-x-6 top-0 h-px bg-gradient-to-r ${rule} opacity-80`}
            />
            <div className={`inline-flex rounded-2xl border border-white/10 bg-white/5 p-2.5 ${accent}`}>
              <Icon />
            </div>
            <h3 className="mt-4 text-base font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fog">{body}</p>
            <p className="mt-4 break-words font-mono text-[11px] leading-relaxed text-fog/60">
              {detail}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
