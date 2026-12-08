import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import { awards, education, news, profile, publications, talks } from '@/content/site';

export default function Home() {

  return (
    <div className="academic-container pb-16">
      <Hero photoSrc={"/oselumese_headshot.jpg"} />

      <section id="news" className="border-b border-border py-12">
        <h2 className="font-display text-2xl font-normal tracking-tight text-foreground">News</h2>
        <ul className="mt-5 space-y-3">
          {news.map((item) => (
            <li
              key={`${item.date}-${item.text.slice(0, 24)}`}
              className="flex flex-col gap-0.5 text-[0.95rem] leading-relaxed sm:flex-row sm:gap-4"
            >
              <span className="w-20 shrink-0 font-mono text-xs text-muted-foreground sm:pt-1">
                {item.date}
              </span>
              <span className="text-foreground/90">
                {item.text}
                {item.href ? (
                  <>
                    {' '}
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="academic-link"
                    >
                      [{item.linkLabel ?? 'Link'}]
                    </a>
                  </>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Projects />

      <section id="publications" className="border-b border-border py-12">
        <h2 className="font-display text-2xl font-normal tracking-tight text-foreground">
          Publications &amp; Talks
        </h2>

        <h3 className="mt-6 font-display text-lg font-normal text-foreground">Publications</h3>
        <ol className="mt-3 space-y-4 text-[0.95rem] leading-relaxed text-foreground/90">
          {publications.map((pub) => (
            <li key={pub.doi}>
              <span>
                {pub.authors.map((author, index) => (
                  <React.Fragment key={author.name}>
                    {index > 0 ? ', ' : ''}
                    {author.me ? (
                      <strong className="font-semibold text-foreground">{author.name}</strong>
                    ) : (
                      author.name
                    )}
                  </React.Fragment>
                ))}
                .{' '}
              </span>
              <span>{pub.title}. </span>
              <em className="italic">{pub.venue}</em>
              <span>
                , {pub.details}, {pub.year}.{' '}
              </span>
              <a
                href={pub.href}
                target="_blank"
                rel="noopener noreferrer"
                className="academic-link"
              >
                [PDF / DOI]
              </a>
            </li>
          ))}
        </ol>

        <h3 className="mt-8 font-display text-lg font-normal text-foreground">
          Talks &amp; Presentations
        </h3>
        <ul className="mt-3 space-y-3 text-[0.95rem] leading-relaxed">
          {talks.map((talk) => (
            <li
              key={talk.title}
              className="flex flex-col gap-0.5 sm:flex-row sm:gap-4"
            >
              <span className="w-20 shrink-0 font-mono text-xs text-muted-foreground sm:pt-1">
                {talk.date}
              </span>
              <span className="text-foreground/90">
                {talk.title}.{' '}
                <span className="text-muted-foreground">{talk.venue}.</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="cv" className="border-b border-border py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-normal tracking-tight text-foreground">
            Curriculum Vitae
          </h2>
          <a
            href={profile.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-primary/40 bg-primary/5 px-3.5 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
          >
            Download CV (PDF)
          </a>
        </div>

        <h3 className="mt-6 font-display text-lg font-normal text-foreground">Education</h3>
        <div className="mt-3 space-y-3">
          {education.map((edu) => (
            <div key={edu.degree} className="text-[0.95rem] leading-relaxed">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <p className="font-medium text-foreground">{edu.institution}</p>
                <span className="font-mono text-xs text-muted-foreground">{edu.dates}</span>
              </div>
              <p className="mt-0.5 text-foreground/90">{edu.degree}</p>
              <p className="mt-1 text-sm text-muted-foreground">{edu.note}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-7 font-display text-lg font-normal text-foreground">Selected Awards</h3>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.95rem] leading-relaxed text-foreground/90">
          {awards.map((award) => (
            <li key={award}>{award}</li>
          ))}
        </ul>
      </section>

      <Contact />
    </div>
  );
}
