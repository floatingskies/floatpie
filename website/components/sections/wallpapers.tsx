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
      eyebrow="Wallpapers"
      title="Sunset Hills, and a shelf of others"
      lede="The Floatpie collection ships inside the image, so the picker works with no network at all. Sunset Hills is the default everywhere: the login screen, the first session's desktop and the lock screen. The DeltaPixel set and the rest of the collection are one click away in the picker."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {wallpapers.map((wallpaper, index) => (
          <figure
            key={wallpaper.file}
            className={
              index === 0 ?
                "group relative overflow-hidden rounded-2xl border border-line sm:col-span-2 lg:row-span-2"
              : "group relative overflow-hidden rounded-2xl border border-line"
            }
          >
            <img
              src={asset(`/wallpapers/${wallpaper.file}.jpg`)}
              alt={`${wallpaper.name} wallpaper`}
              loading="lazy"
              className={
                index === 0 ?
                  "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                : "aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              }
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-3 bg-gradient-to-t from-ink/90 to-transparent px-4 pb-3 pt-10 text-sm">
              <span className="font-medium">{wallpaper.name}</span>
              {wallpaper.note ? (
                <span className="text-[11px] uppercase tracking-[0.18em] text-fog/80">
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
