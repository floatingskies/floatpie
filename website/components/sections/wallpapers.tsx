import { Section } from "@/components/section";
import { asset } from "@/lib/asset";

const wallpapers = [
  { file: "sunset-hills", name: "Sunset Hills", note: "the default" },
  { file: "cloud-hills", name: "Cloud Hills" },
  { file: "snow-forest", name: "Snow Forest" },
  { file: "firewatch-tower", name: "Firewatch Tower" },
  { file: "steeps-of-aurora", name: "Steeps of Aurora" },
  { file: "windwaker-island", name: "Windwaker Island" },
];

export function Wallpapers() {
  return (
    <Section
      id="art"
      eyebrow="Art in the cart"
      title="Sunset Hills, and a shelf of others"
      lede="The Floatpie collection ships inside the image, so the picker works with no network at all. Sunset Hills is the default everywhere: the login screen, the first session's desktop and the lock screen. The DeltaPixel set and the rest are one click away in the picker."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {wallpapers.map((wallpaper, index) => (
          <figure
            key={wallpaper.file}
            className={
              index === 0
                ? "group relative overflow-hidden border-[3px] border-line bg-surface p-1.5 sm:col-span-2 lg:row-span-2"
                : "group relative overflow-hidden border-[3px] border-line bg-surface p-1.5"
            }
          >
            <div className="relative overflow-hidden border-2 border-line">
              <img
                src={asset(`/wallpapers/${wallpaper.file}.jpg`)}
                alt={`${wallpaper.name} wallpaper`}
                loading="lazy"
                className={
                  index === 0
                    ? "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    : "aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                }
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-scanlines opacity-20"
              />
            </div>
            <figcaption className="flex items-baseline justify-between gap-3 px-2 pb-1 pt-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                {wallpaper.name}
              </span>
              {wallpaper.note ? (
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-floatpie-cyan">
                  {wallpaper.note}
                </span>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
