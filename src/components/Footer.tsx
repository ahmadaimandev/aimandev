import Link from "next/link";
import { SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";

interface SocialLink {
  label?: string;
  url?: string;
}

interface FooterProps {
  siteName?: string;
  socialLinks?: SocialLink[];
}

export default function Footer({ siteName, socialLinks }: FooterProps) {
  const name = siteName || SITE_NAME;
  const links =
    socialLinks && socialLinks.length > 0
      ? socialLinks
      : SOCIAL_LINKS.map((link) => ({ label: link.label, url: link.href }));

  return (
    <footer className="border-t border-border-soft bg-white-pure py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between px-6 md:flex-row">
        <p className="text-sm text-gray">
          &copy; {new Date().getFullYear()} {name} Studio. All rights reserved.
        </p>
        <div className="mt-4 flex gap-6 md:mt-0">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.url ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray transition-colors hover:text-charcoal"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
