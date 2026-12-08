import * as React from 'react';
import Image from 'next/image';
import { links, profile } from '@/content/site';

export default function Hero({ photoSrc }: { photoSrc: string | null }) {
  return (
    <section id="about" className="border-b border-border py-12 sm:py-16">
      <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-base text-muted-foreground">{profile.tagline}</p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">{profile.location}</p>
        </div>

        <div className="h-28 w-28 shrink-0 sm:h-32 sm:w-32">
          {photoSrc ? (
            <Image
              src={photoSrc}
              alt={profile.name}
              width={128}
              height={128}
              priority
              className="h-full w-full rounded-lg border border-border object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full select-none items-center justify-center rounded-lg border border-border bg-secondary/60 font-display text-2xl text-muted-foreground"
            >
              OA
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 space-y-3 text-base leading-relaxed text-foreground/90">
        {profile.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <p className="mt-5 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Research interests:</span>{' '}
        {profile.interests.join(', ')}.
      </p>

      <p className="mt-4 text-sm text-muted-foreground">
        Email:{' '}
        <a href={`mailto:${profile.email}`} className="academic-link font-mono text-[0.9em]">
          {profile.email}
        </a>
      </p>

      <nav aria-label="Academic profiles and CV" className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        {links.map((item) => {
          const isExternal = item.href.startsWith('http') || item.href.endsWith('.pdf');
          return (
            <a
              key={item.label}
              href={item.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="academic-link"
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </section>
  );
}
