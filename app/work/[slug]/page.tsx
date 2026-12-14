import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/content/work";
import { site } from "@/content/site";
import { Section } from "@/components/section";
import { ShotFrame } from "@/components/shot";
import { Flow } from "@/components/flow";
import { ChartFigure } from "@/components/charts";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return { title: study.title, description: study.summary };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((c) => c.slug === study.slug);
  const nextStudy = caseStudies[(index + 1) % caseStudies.length];
  const desktopShots = study.shots.filter((s) => s.kind === "desktop");
  const phoneShots = study.shots.filter((s) => s.kind === "phone");
  const back =
    study.group === "analysis"
      ? { href: "/#analysis", label: "All data analysis" }
      : { href: "/#clients", label: "All client work" };

  return (
    <article>
      <div className="wrap pb-12 pt-8 md:pt-14">
        <Link href={back.href} className="text-link text-[0.95rem]">
          {back.label}
        </Link>
        <p className="mt-8 text-muted">
          {study.group === "analysis" ? "Data analysis" : "Client work"},{" "}
          {study.client}
        </p>
        <h1 className="display mt-3 max-w-[22ch] text-[clamp(2.1rem,4.8vw,3.6rem)] tracking-[-0.03em]">
          {study.title}
        </h1>
        <p className="prose-measure mt-6 text-lg text-muted">{study.summary}</p>
        {study.report && (
          <p className="prose-measure mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link className="button" href={study.report.href}>
              {study.report.label}
            </Link>
            <span className="text-[0.95rem] text-muted">{study.report.text}</span>
          </p>
        )}

        <dl className="mt-10 grid gap-x-10 gap-y-5 border-y border-line py-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <dt className="text-sm text-muted">My role</dt>
            <dd className="mt-0.5">{study.role}</dd>
          </div>
          <div className="md:col-span-3">
            <dt className="text-sm text-muted">When</dt>
            <dd className="mt-0.5">{study.timeline}</dd>
            <dt className="mt-4 text-sm text-muted">Status</dt>
            <dd className="mt-0.5">
              {study.status}
              {study.liveUrl && (
                <>
                  {" at "}
                  <a className="text-link" href={study.liveUrl}>
                    {study.liveLabel ?? study.liveUrl}
                  </a>
                </>
              )}
            </dd>
          </div>
          <div className="md:col-span-4">
            <dt className="text-sm text-muted">Built with</dt>
            <dd className="mt-0.5">{study.stack.join(", ")}</dd>
            {study.repoUrl && (
              <>
                <dt className="mt-4 text-sm text-muted">Code</dt>
                <dd className="mt-0.5">
                  <a className="text-link" href={study.repoUrl}>
                    Public repository on GitHub
                  </a>
                </dd>
              </>
            )}
          </div>
        </dl>

        <div className="mt-10">
          <ShotFrame
            shot={study.cover}
            priority
            sizes="(min-width: 72rem) 67rem, 100vw"
          />
        </div>

        {study.sampleNote && (
          <p className="prose-measure mt-6 rounded-lg bg-mark px-4 py-3 text-[0.95rem]">
            {study.sampleNote}
          </p>
        )}
      </div>

      <Section id="problem" title="The problem">
        <div className="prose-measure space-y-4 text-lg">
          {study.problem.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="built" title="What I built">
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {study.built.map((item) => (
            <div key={item.title}>
              <dt className="font-semibold">{item.title}</dt>
              <dd className="mt-1.5 text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="flow" title="How it fits together">
        <Flow steps={study.flow} />
        {study.sample && (
          <figure className="mt-10">
            <figcaption>
              <span className="display block text-xl">{study.sample.title}</span>
              <span className="prose-measure mt-1 block text-sm text-muted">
                {study.sample.caption}
              </span>
            </figcaption>
            <pre
              tabIndex={0}
              className="mt-4 overflow-x-auto rounded-xl border border-line bg-mist p-5 text-[0.82rem] leading-relaxed"
            >
              <code className="font-mono">{study.sample.code}</code>
            </pre>
          </figure>
        )}
      </Section>

      {study.charts && study.charts.length > 0 && (
        <Section id="numbers" title="What the checks show">
          <div className="space-y-8">
            {study.charts.map((chart) => (
              <ChartFigure key={chart.title} chart={chart} />
            ))}
          </div>
        </Section>
      )}

      <Section id="decisions" title="Decisions that mattered">
        <dl className="prose-measure space-y-8">
          {study.decisions.map((item) => (
            <div key={item.title}>
              <dt className="display text-xl">{item.title}</dt>
              <dd className="mt-2">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="screens" title="Screens">
        <div className="space-y-12">
          {desktopShots.map((shot) => (
            <ShotFrame key={shot.src} shot={shot} />
          ))}
          {phoneShots.length > 0 && (
            <div className="flex flex-wrap gap-8">
              {phoneShots.map((shot) => (
                <ShotFrame key={shot.src} shot={shot} />
              ))}
            </div>
          )}
        </div>
      </Section>

      {study.next && study.next.length > 0 && (
        <Section id="next" title="What comes next">
          <ul className="prose-measure list-disc space-y-2 pl-5 marker:text-muted">
            {study.next.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      )}

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-6 py-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-muted">Next case study</p>
            <Link
              href={`/work/${nextStudy.slug}`}
              className="display mt-2 block max-w-[24ch] text-[1.9rem] hover:text-accent"
            >
              {nextStudy.title}
            </Link>
          </div>
          <a className="button self-start md:self-auto" href={`mailto:${site.email}`}>
            Email me
          </a>
        </div>
      </div>
    </article>
  );
}
