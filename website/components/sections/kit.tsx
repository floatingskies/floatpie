import { CpuIcon, GamepadIcon, MonitorIcon, TvIcon } from "@/components/icons";
import { Section } from "@/components/section";

const kit = [
  {
    icon: GamepadIcon,
    title: "Pads report for duty",
    body: "game-devices-udev brings udev rules and uaccess tags for a long list of controllers, including the generic USB HID pads that report nothing but a vendor and product id. Input Remapper autoloads per-device mappings on login, AntiMicroX covers a pad with no layout of its own, and Xbox wireless works because the base already carries Universal Blue's prebuilt kmod-xone matched to its kernel.",
    detail: "game-devices-udev · input-remapper · antimicrox · kmod-xone · evtest",
    accent: "text-floatpie-pink",
  },
  {
    icon: TvIcon,
    title: "The TV comes along",
    body: "libcec gives the machine HDMI-CEC, so the TV remote can wake the box and the box can wake the TV. On a desk machine that is a nice extra; under a television it is the difference between a console and a computer.",
    detail: "libcec",
    accent: "text-floatpie-cyan",
  },
  {
    icon: MonitorIcon,
    title: "No Vulkan, no black window",
    body: "An old iGPU or a VM with no Vulkan driver turns RetroArch into a black window with no menu. On first login floatpie-retro-video-fallback rewrites only the video_driver line of your retroarch.cfg to OpenGL, writes a marker so your own later choice is never overridden, and leaves every other setting alone. RetroDECK needs Vulkan by design; use RetroArch or EmulationStation-DE there.",
    detail: "/usr/libexec/floatpie/retro-video-fallback.sh",
    accent: "text-floatpie-amber",
  },
  {
    icon: CpuIcon,
    title: "Tuned for the machine under the TV",
    body: "ZRAM swap and earlyoom keep a 4 GB box from freezing, irqbalance spreads the USB controller interrupts an emulator front-end leans on, libva carries hardware decode on old Intel iGPUs, and the per-user profile turns off Baloo, blur and animations. Everything in that profile is one command away from stock Plasma.",
    detail: "zram · earlyoom · irqbalance · ujust floatpie-performance --reset",
    accent: "text-floatpie-green",
  },
];

export function Kit() {
  return (
    <Section
      id="kit"
      eyebrow="Around the emulators"
      title="The host-side half of a couch machine"
      lede="An emulator is the easy part. What makes a box feel like a console is a pad that shows up, a TV that turns on with it, and a desktop that still runs on hardware from 2012."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {kit.map(({ icon: Icon, title, body, detail, accent }) => (
          <article
            key={title}
            className="border-[3px] border-line bg-surface p-6 pixel-shadow transition-colors hover:border-white/30"
          >
            <div className="flex items-center gap-3">
              <span className={`inline-flex border-[3px] border-line bg-surface-2 p-2 ${accent}`}>
                <Icon />
              </span>
              <h3 className="text-sm text-white">{title}</h3>
            </div>
            <p className="mt-4 text-base leading-relaxed text-fog">{body}</p>
            <p className="mt-4 break-words border-t-2 border-dashed border-line pt-3 font-mono text-[9px] leading-relaxed text-fog/60">
              {detail}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
