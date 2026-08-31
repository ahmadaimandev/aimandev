import type { Metadata } from "next";
import ContactPageClient from "@/components/ContactPageClient";
import { sanityClient } from "@/lib/sanity";
import { CONTACT_QUERY, SITE_SETTINGS_QUERY } from "@/lib/queries";
import { EMAIL, SOCIAL_LINKS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — let's work together.",
};

export const revalidate = 60;

interface ContactData {
  eyebrow?: string;
  headline?: string;
  description?: string;
  isAvailable?: boolean;
  availabilityLabel?: string;
  availabilityMessage?: string;
}

interface SiteSettings {
  email?: string;
  socialLinks?: { label?: string; url?: string }[];
}

const DEFAULTS = {
  eyebrow: "Get in Touch",
  headline: "Let's work together.",
  description:
    "Have a project in mind or just want to say hello? Fill out the form below or reach out directly via email.",
  availabilityLabel: "Available",
  availabilityMessage:
    "Currently open for freelance projects, collaborations, and full-time opportunities.",
};

async function getContactData(): Promise<ContactData> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return {};
    return (await sanityClient.fetch<ContactData>(CONTACT_QUERY)) || {};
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

export default async function ContactPage() {
  const [contact, settings] = await Promise.all([
    getContactData(),
    getSiteSettings(),
  ]);

  const email = settings.email || EMAIL;
  const socialLinks =
    settings.socialLinks && settings.socialLinks.length > 0
      ? settings.socialLinks
      : SOCIAL_LINKS.map((link) => ({ label: link.label, url: link.href }));

  return (
    <ContactPageClient
      eyebrow={contact.eyebrow || DEFAULTS.eyebrow}
      headline={contact.headline || DEFAULTS.headline}
      description={contact.description || DEFAULTS.description}
      email={email}
      socialLinks={socialLinks}
      isAvailable={contact.isAvailable ?? true}
      availabilityLabel={contact.availabilityLabel || DEFAULTS.availabilityLabel}
      availabilityMessage={
        contact.availabilityMessage || DEFAULTS.availabilityMessage
      }
    />
  );
}
