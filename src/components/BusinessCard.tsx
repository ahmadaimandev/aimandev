"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Mail, Globe, MapPin } from "lucide-react";

export interface BusinessCardProps {
  name: string;
  role: string;
  company: string;
  companyLogo?: string;
  phone: string;
  email: string;
  website?: string;
  address?: string;
  qrSvg: string;
}

const NAVY = "#00295c";
const ORANGE = "#f39100";
const ORANGE_DARK = "#b5590a";

function RibbonCorner() {
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(75% 0%, 100% 0%, 100% 65%, 55% 100%, 40% 100%)",
          backgroundColor: ORANGE_DARK,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(80% 0%, 100% 0%, 100% 58%, 62% 100%, 48% 100%)",
          backgroundColor: ORANGE,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(84% 0%, 93% 0%, 79% 38%, 70% 38%)",
          backgroundColor: "rgba(255,255,255,0.85)",
        }}
      />
    </div>
  );
}

function RibbonEdge() {
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(0% 0%, 6% 0%, 2% 100%, 0% 100%)",
          backgroundColor: ORANGE_DARK,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(0% 0%, 8% 0%, 3% 100%, 0% 100%)",
          backgroundColor: ORANGE,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(4.5% 0%, 7% 0%, 5% 10%, 3% 10%)",
          backgroundColor: "rgba(255,255,255,0.85)",
        }}
      />
    </div>
  );
}

export default function BusinessCard({
  name,
  role,
  company,
  companyLogo,
  phone,
  email,
  website,
  address,
  qrSvg,
}: BusinessCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="card-flip-container aspect-[7/4] w-full max-w-sm">
      <motion.div
        className="card-flip-inner cursor-pointer"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => setFlipped((f) => !f)}
        role="button"
        tabIndex={0}
        aria-label="Flip card"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setFlipped((f) => !f);
        }}
      >
        {/* Back — branding */}
        <div
          className="card-flip-face card-flip-back relative overflow-hidden rounded-2xl shadow-lg"
          style={{ backgroundColor: NAVY }}
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          />
          <RibbonCorner />

          <div className="relative flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
            {companyLogo && (
              <div className="mb-1 flex h-11 w-11 items-center justify-center rounded-full bg-white p-1.5">
                <Image
                  src={companyLogo}
                  alt={company}
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </div>
            )}
            <div className="flex items-baseline">
              <span className="text-xl font-bold tracking-tight text-white">
                {name}
              </span>
              <span className="text-xl font-bold" style={{ color: ORANGE }}>
                .
              </span>
            </div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/50">
              {role}
            </p>
          </div>

          <p className="absolute bottom-4 left-0 right-0 text-center text-[9px] font-bold uppercase tracking-[0.25em] text-white/60">
            {`// ${company} //`}
          </p>
        </div>

        {/* Front — contact */}
        <div
          className="card-flip-face relative overflow-hidden rounded-2xl shadow-lg"
          style={{ backgroundColor: NAVY }}
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          />
          <RibbonEdge />

          <div className="relative flex h-full items-center justify-between gap-2 py-4 pr-4 pl-9">
            <div className="min-w-0 max-w-[63%]">
              <h2 className="truncate text-[15px] leading-tight font-bold tracking-tight text-white">
                {name}
              </h2>
              <p className="mt-0.5 truncate text-[9px] font-bold uppercase tracking-widest text-white/60">
                {role}
              </p>

              <div className="mt-2 space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: ORANGE }}
                  >
                    <Phone size={10} className="text-white" />
                  </span>
                  <span className="truncate text-[11px] font-semibold text-white">
                    {phone}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: ORANGE }}
                  >
                    <Mail size={10} className="text-white" />
                  </span>
                  <span className="truncate text-[11px] font-semibold text-white">
                    {email}
                  </span>
                </div>
                {website && (
                  <div className="flex items-center gap-2">
                    <span
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: ORANGE }}
                    >
                      <Globe size={10} className="text-white" />
                    </span>
                    <span className="truncate text-[11px] font-semibold text-white">
                      {website}
                    </span>
                  </div>
                )}
                {address && (
                  <div className="flex items-start gap-2">
                    <span
                      className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: ORANGE }}
                    >
                      <MapPin size={10} className="text-white" />
                    </span>
                    <span className="text-[9px] leading-snug font-semibold text-white/90">
                      {address}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-center gap-2">
              {companyLogo && (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white p-1">
                  <Image
                    src={companyLogo}
                    alt={company}
                    width={30}
                    height={30}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              <div
                className="rounded-md border-2 bg-white p-1"
                style={{ borderColor: ORANGE }}
              >
                <div
                  className="h-11 w-11 [&_svg]:h-full [&_svg]:w-full"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
