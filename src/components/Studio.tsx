"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { certificates, jobs, libraries, profile, projects, samples } from "@/data/career";

function SampleCard({ sample }: { sample: (typeof samples)[number] }) {
  return (
    <article className="sample-card">
      <div className="sample-shot">
        <Image
          src={sample.image}
          alt=""
          width={1280}
          height={800}
          sizes="(min-width: 768px) 55vw, 100vw"
          className="sample-photo"
        />
      </div>
      <div className="sample-body">
        <h2 className="display text-[clamp(2.2rem,4vw,3.2rem)] leading-[0.9]">{sample.name}</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)]">{sample.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {sample.stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[11px] tracking-[0.12em] text-[var(--muted)] uppercase"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="sample-links">
          <a className="sample-link" href={sample.link} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="sample-link sample-link-demo" href={sample.demo} target="_blank" rel="noreferrer">
            Demo
          </a>
        </div>
      </div>
    </article>
  );
}

export function Studio() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const portraitPanel = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gate: { skip: () => void } = { skip: () => {} };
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

      const curtainEl = curtain.current;
      const panelEl = portraitPanel.current;
      const hamidi = root.current?.querySelector<HTMLElement>(".hero-line.italic");
      const chars = gsap.utils.toArray<HTMLElement>(".hero-char");
      const columns = gsap.utils.toArray<HTMLElement>(".intro-column");
      const line = root.current?.querySelector<HTMLElement>(".hero-name");
      const portrait = root.current?.querySelector<HTMLElement>(".hero-portrait");
      const center = columns[3];
      const sides = columns.filter((column) => column !== center);

      if (!hamidi || !line || !curtainEl || !panelEl || !portrait || !center) return;

      const lineBox = line.getBoundingClientRect();
      line.style.setProperty("--line-w", `${lineBox.width}px`);
      line.querySelectorAll<HTMLElement>(".hero-piece").forEach((piece) => {
        piece.style.setProperty("--char-x", `${piece.getBoundingClientRect().left - lineBox.left}px`);
      });

      const from = center.getBoundingClientRect();
      const to = portrait.getBoundingClientRect();

      gsap.set(".hero-line", { autoAlpha: 1 });
      gsap.set(chars, { yPercent: 110 });
      gsap.set(hamidi, { yPercent: 110 });
      gsap.set(".hero-kicker", { autoAlpha: 0, y: 8 });
      gsap.set(".hero-fade", { autoAlpha: 0, y: 16 });
      gsap.set(portrait, { autoAlpha: 0 });
      gsap.set(["header", ".scroll-progress"], { autoAlpha: 0 });
      gsap.set(panelEl, {
        left: from.left,
        top: from.top,
        width: from.width,
        height: from.height,
        autoAlpha: 1,
      });
      gsap.set(center, { autoAlpha: 0 });

      const finish = () => {
        window.removeEventListener("pointerdown", skip);
        window.removeEventListener("keydown", skip);
        gsap.set([curtainEl, panelEl], { autoAlpha: 0 });
        document.documentElement.classList.remove("is-intro");
        window.dispatchEvent(new Event("intro-unlock"));
      };
      const skip = () => {
        if (tl.progress() < 1) tl.progress(1);
      };

      const tl = gsap.timeline({ onComplete: finish });

      tl.to(
        sides,
        {
          yPercent: (index) => (index % 2 === 0 ? -110 : 110),
          duration: 1.15,
          ease: "power4.inOut",
          stagger: { each: 0.06, from: "center" },
        },
        0.05,
      )
        .to(
          panelEl,
          {
            left: to.left,
            top: to.top,
            width: to.width,
            height: to.height,
            duration: 1.05,
            ease: "power4.inOut",
          },
          0.22,
        )
        .to(chars, { yPercent: 0, duration: 1, ease: "power4.out" }, 0.32)
        .to(hamidi, { yPercent: 0, duration: 1, ease: "power4.out" }, 0.48)
        .to(panelEl, { autoAlpha: 0, duration: 0.28 }, 1.12)
        .to(portrait, { autoAlpha: 1, duration: 0.28 }, "<")
        .to(".hero-kicker", { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out" }, 0.95)
        .to(["header", ".scroll-progress"], { autoAlpha: 1, duration: 0.45, ease: "power2.out" }, "<")
        .to(".hero-fade", { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" }, 1.15);

      gate.skip = skip;
      window.addEventListener("pointerdown", skip);
      window.addEventListener("keydown", skip);

      gsap.utils.toArray<HTMLElement>(".case").forEach((item) => {
        gsap.from(item.querySelector(".case-title"), {
          y: 18,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
          },
        });
      });
    }, root);

    return () => {
      window.removeEventListener("pointerdown", gate.skip);
      window.removeEventListener("keydown", gate.skip);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root} className="relative isolate bg-[var(--bg)] text-[var(--ink)]">
      <div className="hero-ambient" aria-hidden="true" />
      <div ref={curtain} className="intro-columns" aria-hidden="true">
        {Array.from({ length: 7 }, (_, index) => (
          <span key={index} className={index === 3 ? "intro-column intro-column-center" : "intro-column"}>
            {index === 3 ? <img src="/portrait.jpg" alt="" className="intro-column-photo" /> : null}
          </span>
        ))}
      </div>
      <div ref={portraitPanel} className="intro-portrait-panel" aria-hidden="true">
        <img src="/portrait.jpg" alt="" />
      </div>
      <div className="scroll-progress pointer-events-none fixed top-0 right-0 left-0 z-50 h-0.5 bg-[var(--line)]">
        <div ref={bar} className="progress h-full w-full origin-left bg-[var(--accent)]" />
      </div>

      <header
        className={`fixed top-0 right-0 left-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? "border-[var(--line)] bg-[var(--header)] backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 text-[13px] tracking-[0.16em] text-[var(--ink)] uppercase md:px-10">
          <a href="#top" className="mark">
            Shayan Hamidi
          </a>
          <nav className="flex items-center gap-6">
            <a className="mark" href="#work">
              Work
            </a>
            <a className="mark hidden sm:inline" href="#samples">
              Samples
            </a>
            <a className="mark hidden sm:inline" href="#certificates">
              Certificates
            </a>
            <a className="mark" href="#contact">
              Contact
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="flex min-h-[100svh] flex-col justify-end px-6 pt-24 pb-10 md:px-10 md:pb-14">
          <p className="hero-kicker text-[13px] tracking-[0.22em] text-[var(--muted)] uppercase">
            {profile.title} · {profile.location}
          </p>
          <h1
            className="display mt-6 text-[clamp(4.6rem,16vw,12.5rem)] leading-[0.82]"
            aria-label="Shayan Hamidi"
          >
            <span className="block overflow-hidden">
              <span className="hero-line hero-name block whitespace-nowrap" aria-hidden="true">
                {["S", "h", "a", "y", "a", "n"].map((char, index) => (
                  <span
                    key={`${char}-${index}`}
                    className="hero-piece hero-char inline-block"
                  >
                    {char}
                  </span>
                ))}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block italic">Hamidi</span>
            </span>
          </h1>
          <div className="mt-12 grid items-end gap-8 md:grid-cols-[1fr_minmax(200px,280px)] md:gap-12">
            <div>
              <p className="hero-fade max-w-xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">
                {profile.summary}
              </p>
              <div className="hero-fade mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <a className="mark" href={`mailto:${profile.email}`}>
                  Email
                </a>
                <a className="mark" href={profile.linkedin}>
                  LinkedIn
                </a>
                <a className="mark" href={profile.github}>
                  GitHub
                </a>
              </div>
            </div>
            <figure className="hero-portrait w-28 justify-self-start md:w-[13rem] md:justify-self-end">
              <Image
                src="/portrait.jpg"
                alt="Graphic portrait of Shayan Hamidi"
                width={768}
                height={1024}
                priority
                className="h-auto w-full border border-[var(--line)]"
              />
            </figure>
          </div>
        </section>

        <StackMarquee />

        <section id="work" className="px-6 md:px-10">
          <div className="mx-auto max-w-[1440px] border-t border-[var(--line)] pt-8">
            <p className="text-[13px] tracking-[0.22em] text-[var(--muted)] uppercase">Selected work</p>
            <div className="mt-6">
              {timeline.map((entry) => {
                const mark = timelineMark(entry.dates);
                return (
                  <article
                    key={entry.id}
                    className="case grid grid-cols-[4.5rem_1rem_minmax(0,1fr)] gap-x-3 md:grid-cols-[6.5rem_1.25rem_minmax(0,1fr)] md:gap-x-6"
                  >
                    <div className="py-5 text-right md:py-6">
                      <p className="display text-[1.7rem] leading-none md:text-[2rem]">{mark.year}</p>
                      <p className="mt-1.5 text-[11px] leading-tight tracking-[0.08em] text-[var(--muted)] uppercase">
                        {mark.start}
                        {mark.end ? (
                          <span className={`mt-0.5 block ${mark.ongoing ? "text-[var(--accent)]" : ""}`}>
                            {mark.end}
                          </span>
                        ) : null}
                      </p>
                    </div>
                    <div className="relative flex justify-center">
                      <span className="absolute inset-y-0 w-px bg-[var(--line)]" aria-hidden="true" />
                      <span
                        className={`relative mt-[1.7rem] size-2.5 shrink-0 rounded-full ring-4 ring-[var(--bg)] md:mt-8 ${
                          mark.ongoing ? "bg-[var(--accent)]" : "border border-[var(--ink)] bg-[var(--bg)]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0 py-5 md:py-6">
                      {entry.kind === "project" ? (
                        <ProjectBody project={entry.project} />
                      ) : (
                        <RoleBody job={entry.job} />
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="samples" className="px-6 md:px-10">
          <div className="mx-auto max-w-[1440px] border-t border-[var(--line)] pt-8">
            <p className="text-[13px] tracking-[0.22em] text-[var(--muted)] uppercase">Samples</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
              Public projects built to show the work. Not client engagements.
            </p>
            <div className="mt-8 grid gap-5">
              {samples.map((sample) => (
                <SampleCard key={sample.id} sample={sample} />
              ))}
            </div>
          </div>
        </section>

        <section id="certificates" className="px-6 md:px-10">
          <div className="mx-auto max-w-[1440px] border-t border-[var(--line)] pt-8">
            <p className="text-[13px] tracking-[0.22em] text-[var(--muted)] uppercase">Certificates</p>
            <ul className="mt-4 grid md:grid-cols-2 md:gap-x-16">
              {certificates.map((cert) => (
                <li
                  key={cert.id}
                  className="border-b border-[var(--line)] py-4 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  {cert.url ? (
                    <a className="mark" href={cert.url} target="_blank" rel="noreferrer">
                      {cert.name}
                    </a>
                  ) : (
                    <p>{cert.name}</p>
                  )}
                  <p className="mt-1 text-[12px] tracking-[0.08em] text-[var(--muted)] uppercase">
                    {cert.issuer}
                    <span className="mx-2">·</span>
                    {cert.issued}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="px-6 md:px-10">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-3 border-t border-[var(--line)] py-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[13px] tracking-[0.22em] text-[var(--muted)] uppercase">Contact</p>
              <a
                href={`mailto:${profile.email}`}
                className="title-hover display mt-2 block text-[clamp(2rem,4vw,3rem)] leading-none"
              >
                Let’s talk.
              </a>
            </div>
            <a className="mark text-sm" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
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

const MONTHS: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

function startKey(dates: string) {
  const [month, year] = dates.split(" – ")[0].split(" ");
  return Number(year) * 12 + (MONTHS[month] ?? 0);
}

const timeline = [
  ...projects.map((project) => ({
    kind: "project" as const,
    id: project.id,
    dates: project.dates,
    sort: startKey(project.dates),
    project,
  })),
  ...jobs
    .filter((job) => job.company === "Nadin Soft" && job.role === "Frontend Lead")
    .map((job) => ({
      kind: "role" as const,
      id: `${job.role}-${job.dates}`,
      dates: job.dates,
      sort: startKey(job.dates),
      job,
    })),
].sort((a, b) => b.sort - a.sort);

function ProjectBody({ project }: { project: (typeof projects)[number] }) {
  return (
    <>
      <h2 className="case-title display text-[clamp(1.7rem,2.5vw,2.25rem)] leading-none">
        {project.link ? (
          <a href={project.link} className="title-hover">
            {project.name}
          </a>
        ) : (
          project.name
        )}
      </h2>
      <p className="mt-2 text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">
        {project.role}
        {project.team ? ` · ${project.team}` : ""}
        {project.intl ? " · International" : ""}
      </p>
      <p className="mt-2.5 max-w-2xl text-sm leading-snug text-[var(--ink)]/90">{project.points[0]}</p>
      <ul className="mt-1.5 max-w-2xl space-y-1 text-sm leading-snug text-[var(--muted)]">
        {project.points.slice(1).map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p className="mt-2.5 text-xs text-[var(--muted)]">{project.stack.join("  ·  ")}</p>
    </>
  );
}

function RoleBody({ job }: { job: (typeof jobs)[number] }) {
  return (
    <>
      <h2 className="case-title display text-[clamp(1.7rem,2.5vw,2.25rem)] leading-none">
        {job.role}
      </h2>
      <p className="mt-2 text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">
        {job.company} · {job.location}
      </p>
      <ul className="mt-2.5 max-w-2xl space-y-1 text-sm leading-snug text-[var(--muted)]">
        {job.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </>
  );
}

function timelineMark(dates: string) {
  const [start, end = ""] = dates.split(" – ");
  const year = start.slice(-4);
  const startMonth = start.slice(0, -5);
  const ongoing = end === "Present";
  const endLabel = ongoing ? "Present" : end.endsWith(year) ? end.slice(0, -5) : end;
  return { year, start: startMonth, end: endLabel, ongoing };
}

function StackMarquee() {
  return (
    <section aria-label="Libraries and stack" className="marquee border-y border-[var(--line)] py-5">
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </section>
  );
}

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee-group flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {libraries.map((name) => (
        <li key={name} className="flex items-center px-5 text-sm tracking-[0.16em] text-[var(--ink)] uppercase">
          <span className="mr-5 text-[var(--accent)]" aria-hidden="true">
            ●
          </span>
          {name}
        </li>
      ))}
    </ul>
  );
}

function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={() => {
        const root = document.documentElement;
        const next = root.dataset.theme === "light" ? "dark" : "light";
        root.dataset.theme = next;
        localStorage.setItem("theme", next);
      }}
      className="icon-hit h-8 w-8 border border-[var(--line)] normal-case"
    >
      <SunIcon />
      <MoonIcon />
    </button>
  );
}

function SunIcon() {
  return (
    <svg className="theme-icon theme-icon-sun" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        d="M12 4.5V3m0 18v-1.5M4.5 12H3m18 0h-1.5M6.4 6.4 5.3 5.3m13.4 13.4-1.1-1.1M17.6 6.4l1.1-1.1M6.4 17.6l-1.1 1.1M12 8.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Z"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="theme-icon theme-icon-moon" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.5 3.2a8.2 8.2 0 1 0 6.3 12.9A7.2 7.2 0 0 1 14.5 3.2Z"
      />
    </svg>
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
      className="icon-hit"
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
