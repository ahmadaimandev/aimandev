"use client";

import Image from "next/image";
import { WORKPLACES } from "@/lib/constants";

interface Workplace {
  name?: string;
  abbr?: string;
  logo?: string | { asset?: { url?: string } };
}

interface WorkplaceCarouselProps {
  workplaces?: Workplace[];
}

function getWorkplaceLogo(logo: Workplace["logo"]): string {
  if (!logo) return "";
  if (typeof logo === "string") return logo;
  return logo.asset?.url ?? "";
}

export default function WorkplaceCarousel({
  workplaces: sanityWorkplaces,
}: WorkplaceCarouselProps) {
  const workplaces =
    sanityWorkplaces && sanityWorkplaces.length > 0
      ? sanityWorkplaces
      : WORKPLACES.map((w) => ({ name: w.name, abbr: w.abbr, logo: w.logo }));

  const doubleSet = [...workplaces, ...workplaces];
  const track = [...doubleSet, ...doubleSet];

  return (
    <section className="border-b border-border-soft bg-white-pure py-10">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-6 text-center text-xs font-bold uppercase tracking-widest text-gray">
          Organizations I&apos;ve worked with
        </p>
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-fade marquee-fade--left" />
          <div className="marquee-fade marquee-fade--right" />
          <div className="marquee-track flex w-max items-center gap-16 px-8">
            {track.map((wp, i) => {
              const logoUrl = getWorkplaceLogo(wp.logo);
              return (
                <div
                  key={`${wp.abbr}-${i}`}
                  className="flex shrink-0 items-center"
                  title={wp.name}
                >
                  {logoUrl ? (
                    <Image
                      src={logoUrl}
                      alt={wp.name ?? ""}
                      width={110}
                      height={44}
                      loading="eager"
                      className="h-9 w-auto object-contain grayscale transition-all duration-300 hover:grayscale-0"
                      unoptimized
                    />
                  ) : (
                    <div className="h-9 w-24 rounded bg-border-soft" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
