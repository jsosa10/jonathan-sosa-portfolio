import audit from "@/content/data/equipment-audit.json";

// A live summary of the sample equipment audit, drawn from
// content/data/equipment-audit.json. It stands in for a screenshot on the
// home page. Every value is printed, and nothing here is a real record.

const number = new Intl.NumberFormat("en-US");
const share = (part: number, total: number) => `${Math.round((part / total) * 100)}%`;

export const auditPanelCopy = {
  label: "Audit of the sample tracker",
  note: "Sample data. Every record is invented.",
  trustTitle: "How much of the list can be trusted today",
  trust: {
    recent: "Verified in the last 90 days",
    stale: "Checked more than 90 days ago",
    never: "Never verified",
  },
  flagsTitle: "Records flagged, by rule",
  sitesTitle: "Verified in the last 90 days, by site",
};

export function AuditPanel() {
  const copy = auditPanelCopy;
  const total = audit.line_items;
  const trust = [
    { name: copy.trust.recent, value: audit.verified_recent, tone: "bg-accent" },
    { name: copy.trust.stale, value: audit.verified_stale, tone: "bg-accent/45" },
    { name: copy.trust.never, value: audit.never_verified, tone: "bg-muted/40" },
  ];
  const flags = [...audit.flags].sort((a, b) => b.records - a.records);
  const maxFlag = flags[0].records;
  const stats = [
    { name: "Line items", value: audit.line_items },
    { name: "Units", value: audit.units },
    { name: "Need review", value: audit.needs_review, strong: true },
    { name: "No owner", value: audit.no_owner },
  ];

  return (
    <div className="rounded-xl border border-line bg-mist p-5 sm:p-7 md:p-9">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="display text-xl">{copy.label}</p>
        <p className="text-sm text-muted">{copy.note}</p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-5 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name}>
            <dt className="text-sm text-muted">{stat.name}</dt>
            <dd
              className={`display mt-1 text-[2.1rem] tabular-nums ${
                stat.strong ? "text-accent" : ""
              }`}
            >
              {number.format(stat.value)}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <p className="font-semibold">{copy.trustTitle}</p>
        <div
          aria-hidden="true"
          className="mt-3 flex h-4 overflow-hidden rounded-full bg-paper"
        >
          {trust.map((part) => (
            <span
              key={part.name}
              className={`block h-full ${part.tone}`}
              style={{ width: `${(part.value / total) * 100}%` }}
            />
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-1.5 text-[0.95rem]">
          {trust.map((part) => (
            <li key={part.name} className="flex items-center gap-2">
              <span aria-hidden="true" className={`block h-3 w-3 rounded-sm ${part.tone}`} />
              <span>
                <span className="font-semibold tabular-nums">
                  {share(part.value, total)}
                </span>{" "}
                <span className="text-muted">
                  {part.name}, {number.format(part.value)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
        <table className="w-full border-collapse text-[0.95rem]">
          <caption className="mb-3 text-left font-semibold">{copy.flagsTitle}</caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Rule</th>
              <th scope="col">Records</th>
            </tr>
          </thead>
          <tbody>
            {flags.map((flag) => (
              <tr key={flag.name}>
                <th scope="row" className="w-[9.5rem] py-1 pr-3 text-left font-normal">
                  {flag.name}
                </th>
                <td className="py-1">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="block h-3 min-w-[3px] rounded-r bg-accent"
                      style={{ width: `${(flag.records / maxFlag) * 80}%` }}
                    />
                    <span className="tabular-nums">{flag.records}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <table className="w-full border-collapse self-start text-[0.95rem]">
          <caption className="mb-3 text-left font-semibold">{copy.sitesTitle}</caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Site</th>
              <th scope="col">Share verified</th>
            </tr>
          </thead>
          <tbody>
            {audit.verified_by_site.map((site) => (
              <tr key={site.name} className="block py-1.5 lg:table-row lg:py-0">
                <th
                  scope="row"
                  className="block pb-1 text-left font-normal lg:table-cell lg:w-[7.5rem] lg:py-1.5 lg:pr-3"
                >
                  {site.name}
                </th>
                <td className="block lg:table-cell lg:py-1.5">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="block h-2 flex-1 overflow-hidden rounded-full bg-paper"
                    >
                      <span
                        className="block h-full rounded-full bg-accent"
                        style={{ width: `${(site.verified / site.items) * 100}%` }}
                      />
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-right tabular-nums">
                      <span className="font-semibold">
                        {share(site.verified, site.items)}
                      </span>
                      <span className="text-muted">
                        {" "}
                        {site.verified} of {site.items}
                      </span>
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
