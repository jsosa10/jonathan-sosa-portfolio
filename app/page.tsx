import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { caseStudies, clients, type CaseStudy } from "@/content/work";
import { earlierWork, education, skills } from "@/content/background";
import { Section } from "@/components/section";
import { AuditPanel } from "@/components/audit-panel";

const analysis = caseStudies.filter((study) => study.group === "analysis");
const builds = caseStudies.filter((study) => study.group === "build");

// The strip of screenshots under the headline: one from each kind of work.
const reelSlugs = [
  "business-performance-analytics",
  "live-inventory-search",
  "booking-and-leads-for-hvac-contractor",
  "equipment-inventory-tracker",
  "website-for-painting-contractor",
];
const reel = reelSlugs
  .map((slug) => caseStudies.find((study) => study.slug === slug))
  .filter((study): study is CaseStudy => Boolean(study));

export default function HomePage() {
  return (
    <>
      <div className="wrap pb-4 pt-10 md:pt-20">
        <p className="text-muted">
          {site.kicker}
        </p>
        <h1 className="display mt-4 max-w-[17ch] text-[clamp(2.5rem,6.2vw,4.9rem)] leading-[1.02] tracking-[-0.035em]">
          {site.headline}
        </h1>
        <div className="prose-measure mt-8 space-y-4 text-lg text-muted">
          {site.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a className="button" href={`mailto:${site.email}`}>
            Email me
          </a>
          <a className="text-link" href={site.links.linkedin}>
            LinkedIn
          </a>
          {site.links.github && (
            <a className="text-link" href={site.links.github}>
              GitHub
            </a>
          )}
          {site.resumeUrl && (
            <a className="text-link" href={site.resumeUrl}>
              Resume
            </a>
          )}
        </div>
      </div>

      {/* A strip of real screens on its own tinted band. It runs off the
          right edge and scrolls sideways. */}
      <div className="mt-12 border-t border-line bg-mist pb-10 pt-8 md:mt-16 md:pb-14 md:pt-10">
        <p className="wrap flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="display text-xl">{site.reelTitle}</span>
        <span className="text-sm text-muted">{site.reelHint}</span>
      </p>
      <ul
        aria-label="Selected projects"
        className="reel mt-6 flex gap-5 overflow-x-auto pb-2 md:gap-6"
      >
        {reel.map((study, i) => (
          <li key={study.slug} className="w-[82vw] shrink-0 sm:w-[30rem]">
            <Link
              href={`/work/${study.slug}`}
              className="block overflow-hidden rounded-xl border border-line bg-paper shadow-[0_1px_0_var(--line)]"
            >
              <Image
                src={study.cover.src}
                alt={study.cover.alt}
                width={1920}
                height={1200}
                sizes="(min-width: 40rem) 30rem, 82vw"
                priority={i < 2}
                className="h-auto w-full"
              />
            </Link>
            <p className="mt-3 text-[0.95rem] font-medium">{study.short}</p>
            <p className="text-sm text-muted">
              {study.client}
              {study.sampleNote ? ", shown with sample data" : ""}
            </p>
          </li>
        ))}
      </ul>
      </div>

      <div>
        <Section id="analysis" title="Data analysis">
          <p className="prose-measure text-lg">{site.analysisIntro}</p>

          <div className="mt-12 space-y-16">
            {analysis.map((study) => (
              <article key={study.slug}>
                {study.panel === "audit" ? (
                  <AuditPanel />
                ) : (
                  <Link
                    href={`/work/${study.slug}`}
                    className="block overflow-hidden rounded-xl border border-line bg-mist"
                    aria-label={`Case study: ${study.title}`}
                  >
                    <Image
                      src={(study.card ?? study.cover).src}
                      alt={(study.card ?? study.cover).alt}
                      width={1920}
                      height={1200}
                      sizes="(min-width: 72rem) 52rem, 100vw"
                      className="h-auto w-full"
                    />
                  </Link>
                )}
                <div className="mt-6 grid gap-4 md:grid-cols-9 md:gap-8">
                  <div className="md:col-span-4">
                    <p className="text-sm text-muted">{study.client}</p>
                    <h3 className="display mt-1 text-[1.7rem]">
                      <Link
                        href={`/work/${study.slug}`}
                        className="hover:text-accent"
                      >
                        {study.title}
                      </Link>
                    </h3>
                  </div>
                  <div className="md:col-span-5">
                    <p>{study.summary}</p>
                    <p className="mt-3 text-sm text-muted">
                      {study.stack.join(", ")}
                    </p>
                    <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                      <Link href={`/work/${study.slug}`} className="text-link">
                        Read the case study
                      </Link>
                      {study.report && (
                        <Link href={study.report.href} className="text-link">
                          {study.report.label}
                        </Link>
                      )}
                      {study.repoUrl && (
                        <a className="text-link" href={study.repoUrl}>
                          Code on GitHub
                        </a>
                      )}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <h3 className="display mt-20 text-2xl">Earlier analysis work</h3>
          <p className="prose-measure mt-2 text-muted">
            Projects from past roles. The data belongs to those employers, so
            these are described without screens.
          </p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {earlierWork.map((item) => (
              <li
                key={item.title}
                className="grid gap-1 py-6 md:grid-cols-[12.5rem_1fr] md:gap-8"
              >
                <p className="text-[0.95rem] text-muted">
                  {item.where}
                  <br className="hidden md:inline" />
                  <span className="md:hidden">, </span>
                  {item.years}
                </p>
                <div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="prose-measure mt-1.5">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="clients" title="Client work">
          <p className="prose-measure text-lg">{site.clientIntro}</p>

          <ul className="mt-8 divide-y divide-line border-y border-line">
            {clients.map((client) => (
              <li
                key={client.name}
                className="grid gap-1 py-5 md:grid-cols-[14rem_1fr_auto] md:items-baseline md:gap-8"
              >
                <p className="font-semibold">{client.name}</p>
                <p>
                  <span className="text-muted">{client.about}. </span>
                  {client.built}.
                </p>
                <a className="text-link text-[0.95rem]" href={client.url}>
                  {client.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {builds.map((study) => (
              <article key={study.slug}>
                <Link
                  href={`/work/${study.slug}`}
                  className="block overflow-hidden rounded-xl border border-line bg-mist"
                  aria-label={`Case study: ${study.title}`}
                >
                  <Image
                    src={(study.card ?? study.cover).src}
                    alt={(study.card ?? study.cover).alt}
                    width={1920}
                    height={1200}
                    sizes="(min-width: 72rem) 25rem, (min-width: 40rem) 45vw, 100vw"
                    className="h-auto w-full"
                  />
                </Link>
                <p className="mt-5 text-sm text-muted">{study.client}</p>
                <h3 className="display mt-1 text-[1.35rem]">
                  <Link href={`/work/${study.slug}`} className="hover:text-accent">
                    {study.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[0.98rem]">{study.summary}</p>
                <Link
                  href={`/work/${study.slug}`}
                  className="text-link mt-3 inline-block text-[0.95rem]"
                >
                  Read the case study
                </Link>
              </article>
            ))}
          </div>
        </Section>

        <Section id="about" title="About">
          <div className="prose-measure space-y-4 text-lg">
            {site.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <h3 className="display mt-14 text-2xl">Education</h3>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {education.map((item) => (
              <li
                key={item.title}
                className="grid gap-1 py-5 md:grid-cols-[1fr_auto] md:gap-8"
              >
                <div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-muted">{item.school}</p>
                  {item.url && (
                    <a
                      className="text-link mt-2 inline-block text-[0.95rem]"
                      href={item.url}
                    >
                      View the credential
                    </a>
                  )}
                </div>
                <p className="text-[0.95rem] text-muted">{item.date}</p>
              </li>
            ))}
          </ul>

          <h3 className="display mt-14 text-2xl">Skills</h3>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {skills.map((row) => (
              <div
                key={row.group}
                className="grid gap-1 py-4 md:grid-cols-[12.5rem_1fr] md:gap-8"
              >
                <dt className="text-muted">{row.group}</dt>
                <dd>{row.items.join(", ")}</dd>
              </div>
            ))}
          </dl>

          {site.showBuildNote && (
            <div className="prose-measure mt-12">
              <h3 className="font-semibold">How I build</h3>
              <div className="mt-2 space-y-3 text-muted">
                {site.buildNote.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          )}
        </Section>

        <Section id="contact" title="Contact">
          <p className="display max-w-[22ch] text-[clamp(1.7rem,3.4vw,2.6rem)]">
            {site.contactLine}
          </p>
          <p className="mt-6 text-lg">
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <p className="mt-2 text-muted">{site.location}</p>
        </Section>
      </div>
    </>
  );
}
