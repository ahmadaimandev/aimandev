import { NextResponse } from "next/server";
import { sanityClient } from "@/lib/sanity";
import { DIGITAL_CARD_QUERY, SITE_SETTINGS_QUERY } from "@/lib/queries";
import { EMAIL, PHONE, ADDRESS, SITE_URL, EXPERIENCE } from "@/lib/constants";

interface DigitalCardData {
  name?: string;
  role?: string;
  company?: string;
  phone?: string;
  address?: string;
}

interface SiteSettings {
  email?: string;
}

async function getDigitalCard(): Promise<DigitalCardData> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return {};
    return (await sanityClient.fetch<DigitalCardData>(DIGITAL_CARD_QUERY)) || {};
  } catch {
    return {};
  }
}

async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return {};
    return (await sanityClient.fetch<SiteSettings>(SITE_SETTINGS_QUERY)) || {};
  } catch {
    return {};
  }
}

export async function GET() {
  const [card, settings] = await Promise.all([
    getDigitalCard(),
    getSiteSettings(),
  ]);

  const currentExperience = EXPERIENCE.find((e) => e.current) ?? EXPERIENCE[0];

  const name = card.name || "Ahmad Aiman Bin Zulbahari";
  const role = card.role || currentExperience.role;
  const company = card.company || currentExperience.company;
  const phone = card.phone || PHONE;
  const email = settings.email || EMAIL;
  const address = card.address || ADDRESS;

  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:;${name};;;`,
    `FN:${name}`,
    `ORG:${company}`,
    `TITLE:${role}`,
    `TEL;TYPE=CELL:${phone}`,
    `EMAIL:${email}`,
    `ADR:;;${address};;;;`,
    `URL:${SITE_URL}`,
    "END:VCARD",
  ].join("\r\n");

  return new NextResponse(vcard, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${name}.vcf"`,
    },
  });
}
