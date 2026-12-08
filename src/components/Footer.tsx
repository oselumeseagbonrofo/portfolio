import * as React from 'react';
import Link from 'next/link';
import { profile } from '@/content/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8 text-sm text-muted-foreground">
      <div className="academic-container flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {currentYear} {profile.name}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a href={`mailto:${profile.email}`} className="academic-link">
            {profile.email}
          </a>
          <a
            href={profile.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="academic-link"
          >
            CV (PDF)
          </a>
          <Link href="/#about" className="academic-link">
            Back to top
          </Link>
        </div>
      </div>
    </footer>
  );
}
