"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { jobs, profile, projects } from "@/data/career";

export function Studio() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (bar.current) {
        gsap.set(bar.current, { scaleX: 0 });
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            gsap.set(bar.current, { scaleX: self.progress });
          },
        });
      }

      if (reduced) return;

      gsap.from(".hero-line", {
        yPercent: 110,
        duration: 1.15,
        ease: "power4.out",
        stagger: 0.08,
      });

      gsap.from(".hero-fade", {
        y: 24,
        autoAlpha: 0,
        duration: 1,
        delay: 0.35,
        ease: "power3.out",
        stagger: 0.08,
      });

      gsap.utils.toArray<HTMLElement>(".case").forEach((item) => {
        gsap.from(item.querySelector(".case-title"), {
          y: 70,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 78%",
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="bg-[var(--bg)] text-[var(--ink)]">
      <div className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-px bg-white/10">
        <div ref={bar} className="progress h-full w-full bg-[var(--accent)]" />
      </div>

      <header
        className={`fixed top-0 right-0 left-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? "border-[var(--line)] bg-[#090909]/95 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 text-[13px] tracking-[0.16em] text-[var(--ink)] uppercase md:px-10">
          <a href="#top" className="hover:text-[var(--accent)]">
            Shayan Hamidi
          </a>
          <nav className="flex gap-6">
            <a className="hover:text-[var(--accent)]" href="#work">
              Work
            </a>
            <a className="hover:text-[var(--accent)]" href="#path">
              Path
            </a>
            <a className="hover:text-[var(--accent)]" href="#contact">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="flex min-h-[100svh] flex-col justify-end px-6 pt-24 pb-10 md:px-10 md:pb-14">
          <p className="hero-fade text-[13px] tracking-[0.22em] text-[var(--muted)] uppercase">
            {profile.title} · {profile.location}
          </p>
          <h1 className="display mt-6 text-[clamp(4.6rem,16vw,12.5rem)] leading-[0.82]">
            <span className="block overflow-hidden">
              <span className="hero-line block">Shayan</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block italic">Hamidi</span>
            </span>
          </h1>
          <div className="mt-12 grid items-end gap-10 md:grid-cols-[1fr_minmax(280px,420px)]">
            <p className="hero-fade max-w-xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">
              {profile.summary}
            </p>
            <div className="hero-fade flex flex-wrap gap-x-6 gap-y-2 text-sm md:justify-end">
              <a className="border-b border-[var(--accent)] pb-0.5" href={`mailto:${profile.email}`}>
                Email
              </a>
              <a className="border-b border-white/30 pb-0.5 hover:border-[var(--accent)]" href={profile.linkedin}>
                LinkedIn
              </a>
              <a className="border-b border-white/30 pb-0.5 hover:border-[var(--accent)]" href={profile.github}>
                GitHub
              </a>
            </div>
          </div>
        </section>

        <section id="work" className="px-6 md:px-10">
          <div className="mx-auto max-w-[1440px] border-t border-[var(--line)] pt-8">
            <p className="text-[13px] tracking-[0.22em] text-[var(--muted)] uppercase">Selected work</p>
          </div>
          <div className="mx-auto max-w-[1440px]">
            {projects.map((project, index) => (
              <article key={project.id} className="case border-t border-[var(--line)] py-16 md:py-24">
                <div className="grid gap-8 md:grid-cols-[180px_1fr] md:gap-16">
                  <p className="text-sm tracking-[0.18em] text-[var(--muted)] uppercase">
                    {String(index + 1).padStart(2, "0")}
                    <span className="mt-3 block normal-case tracking-normal">{project.dates}</span>
                  </p>
                  <div>
                    <h2 className="case-title display text-[clamp(3rem,7vw,6.5rem)] leading-[0.9]">
                      {project.link ? (
                        <a href={project.link} className="hover:text-[var(--accent)]">
                          {project.name}
                        </a>
                      ) : (
                        project.name
                      )}
                    </h2>
                    <p className="mt-5 text-sm tracking-[0.14em] text-[var(--muted)] uppercase">
                      {project.role}
                      {project.team ? ` · ${project.team}` : ""}
                      {project.intl ? " · International" : ""}
                    </p>
                    <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--ink)]/90">{project.points[0]}</p>
                    <ul className="mt-5 max-w-2xl space-y-2 text-base leading-relaxed text-[var(--muted)]">
                      {project.points.slice(1).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <p className="mt-8 text-sm text-[var(--muted)]">{project.stack.join("  ·  ")}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="path" className="px-6 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1440px] border-t border-[var(--line)] pt-10">
            <p className="text-[13px] tracking-[0.22em] text-[var(--muted)] uppercase">Path</p>
            <div className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {jobs.map((job) => (
                <article key={`${job.company}-${job.role}-${job.dates}`} className="grid gap-3 py-8 md:grid-cols-[220px_1fr] md:gap-16 md:py-10">
                  <p className="text-sm text-[var(--muted)]">{job.dates}</p>
                  <div>
                    <h3 className="display text-3xl md:text-4xl">
                      {job.role}
                      <span className="text-[var(--muted)]"> — {job.company}</span>
                    </h3>
                    <p className="mt-2 text-sm text-[var(--muted)]">{job.location}</p>
                    <ul className="mt-4 max-w-2xl space-y-2 text-[15px] leading-relaxed text-[var(--muted)]">
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 pt-10 pb-24 md:px-10 md:pb-32">
          <div className="mx-auto max-w-[1440px] border-t border-[var(--line)] pt-16">
            <p className="text-[13px] tracking-[0.22em] text-[var(--muted)] uppercase">Contact</p>
            <a
              href={`mailto:${profile.email}`}
              className="display mt-6 block text-[clamp(3rem,8vw,7.5rem)] leading-[0.9] hover:text-[var(--accent)]"
            >
              Let’s talk.
            </a>
            <p className="mt-6 text-[var(--muted)]">{profile.email}</p>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-10 text-xs tracking-[0.14em] text-[var(--muted)] uppercase md:flex-row md:items-center md:justify-between md:px-10">
        <span>© 2026 {profile.name}</span>
        <div className="flex items-center gap-5 normal-case">
          <FooterLink href={`mailto:${profile.email}`} label="Email">
            <GmailIcon />
          </FooterLink>
          <FooterLink href={profile.linkedin} label="LinkedIn">
            <LinkedInIcon />
          </FooterLink>
          <FooterLink href={profile.github} label="GitHub">
            <GitHubIcon />
          </FooterLink>
          <FooterLink href={profile.telegram} label="Telegram">
            <TelegramIcon />
          </FooterLink>
        </div>
      </footer>
    </div>
  );
}

function FooterLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
    >
      {children}
    </a>
  );
}

function GmailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.2-8 5.05L4 8.2V6l8 5.05L20 6v2.2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M6.5 9H3.7v11.3h2.8V9ZM5.1 3.7A1.65 1.65 0 1 0 5.1 7a1.65 1.65 0 0 0 0-3.3ZM20.3 13.4c0-3.1-1.66-4.55-3.88-4.55-1.79 0-2.59.98-3.04 1.67V9H10.6c.04.86 0 11.3 0 11.3h2.78v-6.31c0-.34.02-.67.12-.91.27-.67.88-1.36 1.9-1.36 1.34 0 1.88 1.02 1.88 2.52v6.06h2.78V13.4Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M21.5 4.5 2.7 11.2c-1.28.5-1.27 1.2-.23 1.51l4.82 1.5 1.87 5.72c.23.63.11.88.77.88.5 0 .72-.23 1-.5l2.4-2.33 4.99 3.68c.92.5 1.58.24 1.81-.85l3.27-15.4c.33-1.34-.51-1.95-1.4-1.51ZM8.3 13.7l9.9-6.24c.49-.3.94-.14.57.19l-8.2 7.4-.32 3.4-2-4.75Z" />
    </svg>
  );
}
