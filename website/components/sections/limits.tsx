import { CrossIcon } from "@/components/icons";
import { Section } from "@/components/section";

const limits = [
  {
    title: "No Steam, no Proton",
    body: "This is a retrogaming box. Modern PC games want Steam, a Windows translation layer, a gaming session and per-device TDP tooling; Bazzite does all of that properly. Floatpie deliberately ships none of it, so there is no Steam, Lutris, Gamescope, MangoHud, Gamemode, handheld tuning or Gaming Mode here. Steam is one `flatpak install` away if you want it anyway.",
  },
  {
    title: "Pixel icons stop where the drawing stops",
    body: "The icon theme covers the panel, System Settings, the Plasma applets and the desktop, and the gaps Pixora and Pixelitos leave are drawn by hand. It does not try to replace the thousands of file-type and third-party application icons Breeze carries: those fall back to the generic hicolor artwork. You will get a generic document icon before you get a Breeze one.",
  },
  {
    title: "No arm64 image",
    body: "Aurora DX is published for x86_64 only, so there is no ARM base to overlay and no honest way to promise an ARM build. Raspberry Pi boards, Apple Silicon, Qualcomm laptops and ARM handhelds cannot run this image; an x86_64 mini PC or laptop is the target.",
  },
  {
    title: "No NVIDIA channel yet",
    body: "The recipes track Aurora DX, which is Intel/AMD. There is no driver baked in; on NVIDIA, start from Aurora's nvidia-open image rather than rebasing here.",
  },
];

export function Limits() {
  return (
    <Section
      id="limits"
      eyebrow="What it isn't"
      title="The honest limits"
      lede="A derivative that pretends to be everything is how a project stops being maintainable. These are the things Floatpie deliberately does not do."
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {limits.map((limit) => (
          <li key={limit.title} className="border-[3px] border-line bg-surface p-6 pixel-shadow">
            <div className="flex items-center gap-3">
              <span className="inline-flex border-[3px] border-line bg-surface-2 p-2 text-floatpie-pink">
                <CrossIcon />
              </span>
              <h3 className="text-sm text-white">{limit.title}</h3>
            </div>
            <p className="mt-4 text-base leading-relaxed text-fog">{limit.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
