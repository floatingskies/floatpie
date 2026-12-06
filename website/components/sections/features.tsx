import {
  CartridgeIcon,
  LayersIcon,
  MonitorIcon,
  ShieldIcon,
  TerminalIcon,
  TvIcon,
} from "@/components/icons";
import { Section } from "@/components/section";

const features = [
  {
    icon: MonitorIcon,
    title: "A pixel Plasma style of its own",
    body: "Not Plasma with a wallpaper on top: Floatpie ships its own pixel Plasma style and square Aurorae window frames, in a dark and a light variant, so the whole desk is drawn in the same grid as the icons and the wallpaper.",
    detail: "Floatpie · FloatpieLight",
    accent: "text-floatpie-amber",
  },
  {
    icon: TerminalIcon,
    title: "Fonts that are actually pixel",
    body: "Pixeloid Sans and Pixeloid Mono are installed into the image and checked by the build, so the family the theme's KConfig files ask for is the family fontconfig resolves. There is no silent slide into Noto or Breeze if a font goes missing: the build fails first.",
    detail: "Pixeloid Sans · Pixeloid Mono",
    accent: "text-floatpie-cyan",
  },
  {
    icon: LayersIcon,
    title: "Icons drawn to the 16px grid",
    body: "Pixora and Pixelitos cover the panel, System Settings, the applets and the desktop, and the names neither of them ships are drawn by hand in the same grid: battery levels, Wi-Fi, Bluetooth, media keys, view modes, dialog marks. Breeze is out of the inheritance chain, so a missing icon becomes hicolor, not a smooth Breeze glyph.",
    detail: "Pixora · Pixelitos",
    accent: "text-floatpie-violet",
  },
  {
    icon: ShieldIcon,
    title: "Locked, so an update cannot undo it",
    body: "The colour scheme, Plasma style, decoration, icons, cursor and fonts are pinned in immutable KConfig groups, which is why Plasma's Global Theme picker shows the theme greyed out. It is reversible on purpose: ujust switches the variant, unlocks the groups or puts them back.",
    detail: "ujust floatpie-theme-status · -light · -dark · -unlock · -lock",
    accent: "text-floatpie-green",
  },
  {
    icon: CartridgeIcon,
    title: "Nineteen mascots, not one",
    body: "The slime has a whole Yoshi stable behind it: twelve solids, a rainbow, and the lesbian, trans, bi, pan, nonbinary and ace flag colourways. The boot splash cycles through them and parades a row of minis along the loader, the login splash picks one per session, and every colour ships as a plain PNG you can use anywhere.",
    detail: "/usr/share/floatpie/mascots/ · /usr/share/pixmaps/floatpie/",
    accent: "text-floatpie-pink",
  },
  {
    icon: TvIcon,
    title: "Still an Aurora: signed and reversible",
    body: "Everything Aurora gives you is intact: cosign-signed images, atomic updates, bootable rollbacks, Secure Boot enrollment and the Universal Blue toolbox. stable follows Aurora weekly, latest daily, and macbook carries the Broadcom and FaceTime HD drivers for 2012-2017 Airs.",
    detail: "cosign · bootc · floatpie:{stable,latest,macbook}",
    accent: "text-floatpie-blue",
  },
];

export function Features() {
  return (
    <Section
      id="desktop"
      eyebrow="The desk itself"
      title="Every pixel of the desktop is the image's"
      lede="Floatpie is a thin overlay on Aurora DX, but not a skin over stock Plasma: the style, the decorations, the icons, the fonts, the boot splash and the default wallpaper ship inside it, and they are locked so an update cannot quietly turn the desk back into Breeze."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, body, detail, accent }) => (
          <article
            key={title}
            className="border-[3px] border-line bg-surface p-6 pixel-shadow transition-colors hover:border-white/30"
          >
            <span className={`inline-flex border-[3px] border-line bg-surface-2 p-2 ${accent}`}>
              <Icon />
            </span>
            <h3 className="mt-5 text-sm text-white">{title}</h3>
            <p className="mt-3 text-base leading-relaxed text-fog">{body}</p>
            <p className="mt-4 break-words border-t-2 border-dashed border-line pt-3 font-mono text-[9px] leading-relaxed text-fog/60">
              {detail}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
