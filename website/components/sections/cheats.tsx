import { Section } from "@/components/section";

const cheats = [
  {
    command: "ujust floatpie-theme-status",
    body: "Which theme files are locked, which variant is active, and where the backups live.",
  },
  {
    command: "ujust floatpie-theme-light",
    body: "Switch the locked pixel theme to its light variant. Log out and back in.",
  },
  {
    command: "ujust floatpie-theme-dark",
    body: "Switch it back to the dark variant.",
  },
  {
    command: "ujust floatpie-theme-unlock",
    body: "Move the immutable KConfig groups aside so any Global Theme can be applied.",
  },
  {
    command: "ujust floatpie-theme-lock",
    body: "Put the locked pixel theme back, whichever variant was last written.",
  },
  {
    command: "ujust floatpie-performance",
    body: "Apply the fast per-user profile: Baloo off, blur off, animations instant.",
  },
  {
    command: "ujust floatpie-performance-reset",
    body: "Remove that profile and go back to stock Plasma settings.",
  },
  {
    command: "mkdir -p ~/ROMs/psx",
    body: "An account older than the image gets no /etc/skel, so create the system folders by hand.",
  },
  {
    command: "flatpak install flathub com.valvesoftware.Steam",
    body: "Steam is not shipped on purpose. Install it yourself if you want modern PC games as well.",
  },
];

export function Cheats() {
  return (
    <Section
      id="cheats"
      eyebrow="Cheat codes"
      title="The commands the image leaves you"
      lede="No hidden menus: every switch below is a ujust recipe or a single command, so the desk can be put back the way it shipped without reinstalling anything."
    >
      <div className="border-[3px] border-line bg-surface pixel-shadow">
        <div className="flex items-center gap-1.5 border-b-[3px] border-line bg-surface-2 px-4 py-2.5">
          <span className="h-2.5 w-2.5 bg-floatpie-pink" />
          <span className="h-2.5 w-2.5 bg-floatpie-amber" />
          <span className="h-2.5 w-2.5 bg-floatpie-green" />
          <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.18em] text-fog/70">
            ~ floatpie
          </span>
        </div>
        <ul className="divide-y-2 divide-line">
          {cheats.map((cheat) => (
            <li
              key={cheat.command}
              className="grid gap-1.5 px-4 py-3.5 md:grid-cols-[minmax(0,26rem)_1fr] md:items-baseline md:gap-6"
            >
              <code className="break-words font-mono text-[10px] leading-relaxed text-floatpie-cyan">
                <span className="mr-2 text-fog/40">$</span>
                {cheat.command}
              </code>
              <span className="text-base leading-relaxed text-fog">{cheat.body}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
