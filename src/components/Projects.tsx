import * as React from 'react';
import { otherProjects, projects } from '@/content/site';
import { ProjectFigure } from '@/components/ProjectFigures';

export default function Projects() {
  return (
    <section id="research" className="border-b border-border py-12">
      <h2 className="font-display text-2xl font-normal tracking-tight text-foreground">
        Research &amp; Projects
      </h2>

      <div className="mt-6 space-y-10">
        {projects.map((project) => (
          <article key={project.id}>
            <h3 className="font-display text-xl font-normal leading-snug text-foreground">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-muted-foreground">{project.meta}</p>

            <div className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-foreground/90">
              <p>
                <span className="font-medium text-foreground">Problem.</span> {project.problem}
              </p>
              <p>
                <span className="font-medium text-foreground">Method.</span> {project.method}
              </p>
              <p>
                <span className="font-medium text-foreground">Result.</span> {project.result}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="academic-link"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <ProjectFigure id={project.id} />
          </article>
        ))}
      </div>

      <div className="mt-10 border-t border-border pt-8">
        <h3 className="font-display text-lg font-normal text-foreground">Other software projects</h3>
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
          {otherProjects.map((item) => (
            <li key={item.title}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="academic-link font-medium"
              >
                {item.title}
              </a>
              {' — '}
              <span>{item.description}</span>
              {item.code ? (
                <>
                  {' '}
                  (
                  <a
                    href={item.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="academic-link"
                  >
                    Code
                  </a>
                  )
                </>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
