export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  siteName,
  siteDescription,
  email,
  socialLinks[]{
    label,
    url
  }
}`;

export const CONTACT_QUERY = `*[_type == "contact"][0]{
  eyebrow,
  headline,
  description,
  isAvailable,
  availabilityLabel,
  availabilityMessage
}`;

export const DIGITAL_CARD_QUERY = `*[_type == "digitalCard"][0]{
  name,
  role,
  company,
  phone,
  whatsappNumber,
  address
}`;

export const ABOUT_QUERY = `*[_type == "about"][0]{
  tagline,
  headline,
  philosophy,
  stats[]{
    number,
    label
  },
  skills[]{
    category,
    items
  },
  experience[]{
    role,
    company,
    period,
    location,
    current
  },
  socialLinks[]{
    platform,
    url
  }
}`;

export const HOMEPAGE_QUERY = `*[_type == "homepage"][0]{
  heroBadge,
  heroHeadline,
  heroSubtext,
  philosophyQuote,
  philosophyBody,
  philosophyAuthor,
  processSteps[]{
    title,
    description,
    icon
  },
  workplaces[]{
    name,
    abbr,
    "logo": logo.asset->url
  }
}`;

export const ABOUT_HOMEPAGE_QUERY = `*[_type == "about"][0]{
  stats[]{
    number,
    label
  },
  skills[]{
    category,
    items
  }
}`;

export const PROJECTS_QUERY = `*[_type == "project"] | order(_createdAt desc){
  _id,
  title,
  "slug": slug.current,
  description,
  coverImage,
  tags,
  liveUrl,
  githubUrl
}`;

export const PROJECT_BY_SLUG_QUERY = `*[_type == "project" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  description,
  coverImage,
  images,
  tags,
  liveUrl,
  githubUrl,
  body
}`;

export const POSTS_QUERY = `*[_type == "post"] | order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  publishedAt,
  tags
}`;

export const POST_BY_SLUG_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  publishedAt,
  tags,
  body
}`;
