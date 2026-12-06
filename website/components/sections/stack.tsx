const stack = [
  "RetroArch",
  "EmulationStation-DE",
  "RetroDECK",
  "libretro cores",
  "~/ROMs",
  "Input Remapper",
  "AntiMicroX",
  "game-devices-udev",
  "kmod-xone",
  "libcec",
  "flatpak preinstall",
  "Plasma 6",
  "Floatpie theme",
  "Pixeloid",
  "Pixora icons",
  "19 mascots",
  "bootc",
  "BlueBuild",
  "cosign",
];

const dots = [
  "bg-floatpie-cyan",
  "bg-floatpie-pink",
  "bg-floatpie-violet",
  "bg-floatpie-green",
  "bg-floatpie-amber",
  "bg-floatpie-blue",
];

export function StackStrip() {
  return (
    <div id="stack" className="scroll-mt-24 border-b-[3px] border-line bg-surface/70">
      <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-6">
        <p className="text-center font-mono text-[9px] uppercase tracking-[0.24em] text-fog/70">
          In the image, or installed by it on first boot
        </p>
        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {stack.map((name, index) => (
            <li
              key={name}
              className="inline-flex items-center gap-2 border-2 border-line bg-ink px-2.5 py-1 font-mono text-[10px] text-fog transition-colors hover:border-floatpie-cyan/70 hover:text-white"
            >
              <span className={`h-1.5 w-1.5 ${dots[index % dots.length]}`} />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
