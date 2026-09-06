import type { Metadata } from "next";
import QRCode from "qrcode";
import BusinessCard from "@/components/BusinessCard";
import { sanityClient } from "@/lib/sanity";
import { DIGITAL_CARD_QUERY, SITE_SETTINGS_QUERY } from "@/lib/queries";
import {
  EMAIL,
  PHONE,
  ADDRESS,
  SITE_URL,
  EXPERIENCE,
  WORKPLACES,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Digital Card",
  description: "Save Aiman's contact details or connect directly.",
};

export const revalidate = 60;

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

async function getQrCode(): Promise<string> {
  return QRCode.toString(`${SITE_URL}/card`, {
    type: "svg",
    margin: 1,
    color: { dark: "#1A1A1E", light: "#00000000" },
  });
}

export default async function DigitalCardPage() {
  const [card, settings, qrSvg] = await Promise.all([
    getDigitalCard(),
    getSiteSettings(),
    getQrCode(),
  ]);

  const currentExperience = EXPERIENCE.find((e) => e.current) ?? EXPERIENCE[0];
  const name = card.name || "Ahmad Aiman Bin Zulbahari";
  const role = card.role || currentExperience.role;
  const company = card.company || currentExperience.company;
  const phone = card.phone || PHONE;
  const email = settings.email || EMAIL;
  const address = card.address || ADDRESS;
  const companyLogo = WORKPLACES.find((w) => w.name === company)?.logo;

  return (
    <section className="flex min-h-[90vh] items-center justify-center border-t border-border-soft bg-background px-6 py-16">
      <BusinessCard
        name={name}
        role={role}
        company={company}
        companyLogo={companyLogo}
        phone={phone}
        email={email}
        website={SITE_URL.replace(/^https?:\/\//, "")}
        address={address}
        qrSvg={qrSvg}
      />
    </section>
  );
}
