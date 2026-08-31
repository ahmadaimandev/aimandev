"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Music2, ArrowUpRight } from "lucide-react";

interface TopTrack {
  hasTrack: boolean;
  title?: string;
  artist?: string;
  albumArt?: string | null;
  url?: string;
}

export default function SpotifyTopTrack() {
  const [data, setData] = useState<TopTrack | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchTopTrack() {
      try {
        const res = await fetch("/api/spotify/top-track");
        const json = await res.json();
        if (active) setData(json);
      } catch {
        if (active) setData({ hasTrack: false });
      }
    }

    fetchTopTrack();
    return () => {
      active = false;
    };
  }, []);

  if (!data?.hasTrack) return null;

  return (
    <a
      href={data.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-group bento-card group flex w-full max-w-md items-center gap-5 rounded-2xl bg-white-pure p-5"
    >
      <div className="card-img-wrap relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border-soft">
        {data.albumArt ? (
          <Image
            src={data.albumArt}
            alt={data.title ?? ""}
            width={80}
            height={80}
            className="h-20 w-20 object-cover"
            unoptimized
          />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center bg-background">
            <Music2 size={26} className="text-gray" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <Music2 size={13} className="shrink-0 text-mint-dark" />
          <span className="text-xs font-bold uppercase tracking-widest text-mint-dark">
            On Repeat
          </span>
        </div>
        <p className="mt-1.5 truncate text-base font-bold text-charcoal">
          {data.title}
        </p>
        <p className="truncate text-sm text-gray">{data.artist}</p>
      </div>

      <ArrowUpRight
        size={20}
        className="shrink-0 text-gray transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-charcoal"
      />
    </a>
  );
}
