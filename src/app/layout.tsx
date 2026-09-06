import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import DigitalCardLauncher from "@/components/DigitalCardLauncher";
import QRCode from "qrcode";
import { sanityClient } from "@/lib/sanity";
import { SITE_SETTINGS_QUERY, DIGITAL_CARD_QUERY } from "@/lib/queries";
import {
  SITE_NAME,
  SITE_DESCRIPTION,
  SOCIAL_LINKS,
  EMAIL,
  PHONE,
  ADDRESS,
  SITE_URL,
  EXPERIENCE,
  WORKPLACES,
} from "@/lib/constants";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["300", "400", "500", "600", "700"],
});

interface SiteSettings {
  siteName?: string;
  siteDescription?: string;
  email?: string;
  socialLinks?: { label?: string; url?: string }[];
}

interface DigitalCardData {
  name?: string;
  role?: string;
  company?: string;
  phone?: string;
  address?: string;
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

async function getDigitalCard(): Promise<DigitalCardData> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return {};
    return (await sanityClient.fetch<DigitalCardData>(DIGITAL_CARD_QUERY)) || {};
  } catch {
    return {};
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteName = settings.siteName || SITE_NAME;
  const description = settings.siteDescription || SITE_DESCRIPTION;

  return {
    title: {
      default: `${siteName} | Portfolio`,
      template: `%s | ${siteName}`,
    },
    description,
    openGraph: {
      title: `${siteName} | Portfolio`,
      description,
      url: "https://aimandev.vercel.app",
      siteName,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${siteName} | Portfolio`,
      description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, card] = await Promise.all([
    getSiteSettings(),
    getDigitalCard(),
  ]);
  const siteName = settings.siteName || SITE_NAME;
  const socialLinks =
    settings.socialLinks && settings.socialLinks.length > 0
      ? settings.socialLinks
      : SOCIAL_LINKS.map((link) => ({ label: link.label, url: link.href }));

  const currentExperience = EXPERIENCE.find((e) => e.current) ?? EXPERIENCE[0];
  const cardName = card.name || "Ahmad Aiman Bin Zulbahari";
  const cardRole = card.role || currentExperience.role;
  const cardCompany = card.company || currentExperience.company;
  const cardPhone = card.phone || PHONE;
  const cardEmail = settings.email || EMAIL;
  const cardAddress = card.address || ADDRESS;
  const companyLogo = WORKPLACES.find((w) => w.name === cardCompany)?.logo;
  const qrSvg = await QRCode.toString(`${SITE_URL}/card`, {
    type: "svg",
    margin: 1,
    color: { dark: "#1A1A1E", light: "#00000000" },
  });

  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar siteName={siteName} />
        <main className="flex-1 bg-white-pure">{children}</main>
        <Footer siteName={siteName} socialLinks={socialLinks} />
        <BackToTop />
        <DigitalCardLauncher
          name={cardName}
          role={cardRole}
          company={cardCompany}
          companyLogo={companyLogo}
          phone={cardPhone}
          email={cardEmail}
          website={SITE_URL.replace(/^https?:\/\//, "")}
          address={cardAddress}
          qrSvg={qrSvg}
        />
      </body>
    </html>
  );
}
