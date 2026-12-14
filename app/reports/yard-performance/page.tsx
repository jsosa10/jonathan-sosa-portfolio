import type { Metadata } from "next";
import Link from "next/link";
import { report } from "@/content/report";
import { site } from "@/content/site";
import { Section } from "@/components/section";
import { YardReport } from "@/components/report";

export const metadata: Metadata = {
  title: report.title,
  description: report.intro,
};

export default function YardReportPage() {
  const questions = [
    { id: "growth", title: report.growth.title },
    { id: "mix", title: report.mix.title },
    { id: "accounts", title: report.accounts.title },
    { id: "quiet", title: report.quiet.title },
    { id: "shelf", title: report.shelf.title },
  ];

  return (
    <article>
      <div className="wrap pb-12 pt-8 md:pt-14">
        <Link href={report.back.href} className="text-link text-[0.95rem]">
          {report.back.label}
        </Link>
        <p className="mt-8 text-muted">{report.kicker}</p>
        <h1 className="display mt-3 max-w-[22ch] text-[clamp(2.1rem,4.8vw,3.6rem)] tracking-[-0.03em]">
          {report.title}
        </h1>
        <p className="prose-measure mt-6 text-lg text-muted">{report.intro}</p>
        <p className="prose-measure mt-6 rounded-lg bg-mark px-4 py-3 text-[0.95rem]">
          {report.sampleNote}
        </p>
        <ol className="mt-8 grid gap-x-10 gap-y-2 border-y border-line py-6 sm:grid-cols-2">
          {questions.map((q, i) => (
            <li key={q.id}>
              <a href={`#${q.id}`} className="text-link">
                {i + 1}. {q.title}
              </a>
            </li>
          ))}
        </ol>
      </div>

      <YardReport />

      <Section id="method" title={report.method.title}>
        <ul className="prose-measure list-disc space-y-2 pl-5 marker:text-muted">
          {report.method.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </Section>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-6 py-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-muted">How it was built</p>
            <Link
              href={report.back.href}
              className="display mt-2 block max-w-[24ch] text-[1.9rem] hover:text-accent"
            >
              Read the case study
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
