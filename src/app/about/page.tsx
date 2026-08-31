import { sanityClient } from "@/lib/sanity";
import { ABOUT_QUERY } from "@/lib/queries";
import { EXPERIENCE, ABOUT_STORY } from "@/lib/constants";
import AboutPageClient from "@/components/AboutPageClient";

export const revalidate = 60;

interface SanityAbout {
  tagline?: string;
  headline?: string;
  philosophy?: string;
  experience?: {
    role: string;
    company: string;
    period: string;
    location?: string;
    current?: boolean;
  }[];
}

async function getAboutData(): Promise<SanityAbout> {
  try {
    const data = await sanityClient.fetch<SanityAbout>(ABOUT_QUERY);
    return data || {};
  } catch {
    return {};
  }
}

export default async function AboutPage() {
  const sanityData = await getAboutData();

  const tagline = sanityData.tagline || ABOUT_STORY.tagline;
  const headline = sanityData.headline || ABOUT_STORY.headline;
  const philosophy =
    sanityData.philosophy || ABOUT_STORY.paragraphs.join("\n\n");
  const experience =
    sanityData.experience && sanityData.experience.length > 0
      ? sanityData.experience
      : EXPERIENCE.map((exp) => ({
          ...exp,
          current: Boolean(exp.current),
        }));

  return (
    <AboutPageClient
      tagline={tagline}
      headline={headline}
      philosophy={philosophy}
      experience={experience}
    />
  );
}
