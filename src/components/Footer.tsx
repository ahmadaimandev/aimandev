import Link from "next/link";
import { SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-border-soft bg-white-pure py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between px-6 md:flex-row">
        <p className="text-sm text-gray">
          &copy; {new Date().getFullYear()} {SITE_NAME} Studio. All rights reserved.
        </p>
        <div className="mt-4 flex gap-6 md:mt-0">
          {SOCIAL_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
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
