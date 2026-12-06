import { Hero } from "@/components/hero";
import { Cheats } from "@/components/sections/cheats";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { Features } from "@/components/sections/features";
import { Games } from "@/components/sections/games";
import { Install } from "@/components/sections/install";
import { Kit } from "@/components/sections/kit";
import { Limits } from "@/components/sections/limits";
import { StackStrip } from "@/components/sections/stack";
import { Wallpapers } from "@/components/sections/wallpapers";

export default function Home() {
  return (
    <main>
      <Hero />
      <StackStrip />
      <Games />
      <Kit />
      <Features />
      <Cheats />
      <Install />
      <Wallpapers />
      <Limits />
      <Cta />
      <Faq />
    </main>
  );
}
