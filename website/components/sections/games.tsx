import { CartridgeIcon, LayersIcon, MonitorIcon } from "@/components/icons";
import { Section } from "@/components/section";

const frontends = [
  {
    icon: CartridgeIcon,
    name: "RetroArch",
    role: "the core host",
    body: "The front-end the libretro cores plug into: shaders, rewind, run-ahead, save states, netplay, and the config Floatpie edits when a machine has no Vulkan driver. It scans ~/ROMs like everything else here.",
    detail: "org.libretro.RetroArch",
    accent: "text-floatpie-cyan",
    bar: "bg-floatpie-cyan",
  },
  {
    icon: MonitorIcon,
    name: "EmulationStation-DE",
    role: "the library",
    body: "Opens on a pad-first shelf of systems, one per folder in ~/ROMs, with box art and a per-system emulator pick. A system only appears once its folder has a game in it, so the first boot is not a wall of empty tiles.",
    detail: "org.es_de.emulationstation-de",
    accent: "text-floatpie-pink",
    bar: "bg-floatpie-pink",
  },
  {
    icon: LayersIcon,
    name: "RetroDECK",
    role: "the whole cabinet",
    body: "One curated sandbox with RetroArch, the standalone emulators, its own front-end and per-system configs already assembled, for people who would rather not pick cores by hand. It wants Vulkan; the other two do not.",
    detail: "net.retrodeck.retrodeck",
    accent: "text-floatpie-amber",
    bar: "bg-floatpie-amber",
  },
];

const systems = [
  "nes",
  "snes",
  "n64",
  "gb",
  "gbc",
  "gba",
  "nds",
  "genesis",
  "saturn",
  "dreamcast",
  "psx",
  "ps2",
  "psp",
  "mame",
  "arcade",
  "atari2600",
];

export function Games() {
  return (
    <Section
      id="games"
      eyebrow="On the cart"
      title="Three front-ends, installed before you ask"
      lede="Floatpie ships no games, but it ships every piece of software around them. The emulators arrive through flatpak's own preinstall list on first boot, so they update like any other app and stay uninstalled if you remove one."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {frontends.map(({ icon: Icon, name, role, body, detail, accent, bar }, index) => (
          <article
            key={name}
            className="border-[3px] border-line bg-surface p-6 pixel-shadow transition-colors hover:border-white/30"
          >
            <div className="flex items-start justify-between gap-3">
              <span className={`inline-flex border-[3px] border-line bg-surface-2 p-2 ${accent}`}>
                <Icon />
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-fog/40">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-5 text-sm text-white">{name}</h3>
            <p className={`mt-1 font-mono text-[9px] uppercase tracking-[0.18em] ${accent}`}>
              {role}
            </p>
            <p className="mt-3 text-base leading-relaxed text-fog">{body}</p>
            <p className="mt-4 break-words border-t-2 border-dashed border-line pt-3 font-mono text-[9px] leading-relaxed text-fog/60">
              {detail}
            </p>
            <div className={`mt-4 h-1.5 w-12 ${bar}`} aria-hidden="true" />
          </article>
        ))}
      </div>

      <div className="mt-5 border-[3px] border-dashed border-line bg-surface/50 px-5 py-4">
        <p className="text-base leading-relaxed text-fog">
          Nothing is baked into the image or the live ISO. The same preinstall list
          brings <span className="text-white">Flatseal</span> and{" "}
          <span className="text-white">Warehouse</span>, because permissions and app
          management matter more on an atomic system than on a traditional one.
        </p>
      </div>

      <div className="mt-10 border-[3px] border-line bg-surface-2 p-6 md:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="text-sm text-white">Sixteen folders, made before you sign in</h3>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-floatpie-green">
            /etc/skel/ROMs
          </p>
        </div>
        <ul className="mt-5 flex flex-wrap gap-2">
          {systems.map((system) => (
            <li
              key={system}
              className="border-2 border-line bg-ink px-2.5 py-1 font-mono text-[10px] text-fog"
            >
              ~/ROMs/{system}
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-fog">
          Every new account gets the folders all three front-ends scan, named the way
          EmulationStation-DE names the systems, plus a README that explains the rest.
          An account that already existed can create the same names with{" "}
          <code className="font-mono text-[10px] text-floatpie-cyan">mkdir -p ~/ROMs</code>.
          Saves stay in the emulator&apos;s own directory and BIOS files go in
          RetroArch&apos;s <span className="font-mono text-[10px]">system</span> folder.
        </p>
      </div>
    </Section>
  );
}
