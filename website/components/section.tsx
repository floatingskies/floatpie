import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  eyebrow,
  title,
  lede,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lede?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("border-t-[3px] border-line py-16 md:py-20", className)}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 bg-floatpie-cyan" aria-hidden="true" />
          <span className="h-2 w-2 bg-floatpie-violet" aria-hidden="true" />
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-floatpie-cyan">
            {eyebrow}
          </p>
        </div>
        <h2 className="mt-5 max-w-3xl text-balance text-xl text-white md:text-2xl">{title}</h2>
        {lede ? (
          <p className="mt-4 max-w-2xl text-balance text-lg leading-relaxed text-fog">{lede}</p>
        ) : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
