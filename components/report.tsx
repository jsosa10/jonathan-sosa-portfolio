"use client";

import { useState, type ReactNode } from "react";
import { Section } from "@/components/section";
import {
  count,
  money,
  percent,
  report,
  reportData,
  years,
  type Account,
} from "@/content/report";

// The interactive report. Each section keeps its own small piece of state
// and recalculates from the two data files when a control changes.
// Charts follow components/charts.tsx: plain tables, one accent color,
// every value printed.

const { sales, stock } = reportData;

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// "2024-12-09" becomes "Dec 2024", without going through Date.
const monthOf = (iso: string) =>
  `${MONTH_NAMES[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

function Choice<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-muted">{label}</span>
      {options.map((option) => {
        const on = option.value === value;
        return (
          <button
            key={String(option.value)}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(option.value)}
            className={`min-h-[2.75rem] rounded-lg border px-3.5 text-[0.95rem] font-medium ${
              on
                ? "border-ink bg-ink text-paper"
                : "border-line hover:border-ink"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function Controls({ children }: { children: ReactNode }) {
  return <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">{children}</div>;
}

// The sentence that restates the chart in words. It is announced to
// screen readers when a control changes it.
function Reading({ children }: { children: ReactNode }) {
  return (
    <p aria-live="polite" className="prose-measure mt-6 rounded-lg bg-mark px-4 py-3">
      {children}
    </p>
  );
}

function Advice({ children }: { children: ReactNode }) {
  return (
    <div className="prose-measure mt-6 border-l-2 border-accent pl-4">
      <p className="text-sm text-muted">{report.adviceLabel}</p>
      <p className="mt-1">{children}</p>
    </div>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="prose-measure text-lg">{children}</p>;
}

function Frame({ children }: { children: ReactNode }) {
  return <div className="mt-6 rounded-xl border border-line p-5 md:p-7">{children}</div>;
}

function Bar({ share, quiet = false }: { share: number; quiet?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`block min-w-[3px] rounded-r ${
        quiet ? "h-2 bg-muted/45" : "h-3.5 bg-accent"
      }`}
      style={{ width: `${Math.max(0, share) * 100}%` }}
    />
  );
}

/* 1. Growth */

type GrowthMeasure = "revenue" | "invoices";
const GROWTH_YEARS = [2024, 2025, 2026];

function monthValue(year: number, month: number, measure: GrowthMeasure) {
  const key = `${year}-${String(month).padStart(2, "0")}`;
  return sales.months.find((m) => m.month === key)?.[measure] ?? 0;
}

function Growth() {
  const copy = report.growth;
  const [year, setYear] = useState(2025);
  const [measure, setMeasure] = useState<GrowthMeasure>("revenue");
  const show = measure === "revenue" ? money : count;

  // The last year in the data stops at June. July was partial.
  const lastMonth = year === 2026 ? 6 : 12;
  const rows = Array.from({ length: lastMonth }, (_, i) => ({
    name: MONTH_NAMES[i],
    now: monthValue(year, i + 1, measure),
    before: monthValue(year - 1, i + 1, measure),
  }));
  const max = Math.max(...rows.flatMap((r) => [r.now, r.before]));
  const total = rows.reduce((sum, r) => sum + r.now, 0);
  const totalBefore = rows.reduce((sum, r) => sum + r.before, 0);

  return (
    <Section id="growth" title={copy.title}>
      <Lead>{copy.lead}</Lead>
      <Controls>
        <Choice
          label={copy.yearLabel}
          value={year}
          onChange={setYear}
          options={GROWTH_YEARS.map((y) => ({ value: y, label: String(y) }))}
        />
        <Choice
          label={copy.measureLabel}
          value={measure}
          onChange={setMeasure}
          options={[
            { value: "revenue", label: copy.measures.revenue },
            { value: "invoices", label: copy.measures.invoices },
          ]}
        />
      </Controls>
      <Frame>
        <p className="mb-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="block h-3 w-5 rounded-sm bg-accent" />
            {year}
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="block h-2 w-5 rounded-sm bg-muted/45" />
            {year - 1}
          </span>
        </p>
        <table className="w-full border-collapse text-[0.95rem]">
          <caption className="sr-only">
            {copy.measures[measure]} by month, {year} against {year - 1}. Sample data.
          </caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Month</th>
              <th scope="col">{year}</th>
              <th scope="col">{year - 1}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name} className="border-t border-line first:border-t-0">
                <th scope="row" className="w-12 py-2 pr-3 text-left align-middle font-normal">
                  {row.name}
                </th>
                <td className="py-2 align-middle">
                  <div className="flex items-center gap-3">
                    <span className="block flex-1">
                      <Bar share={(row.now / max) * 0.98} />
                    </span>
                    <span className="w-[5.5rem] shrink-0 text-right font-medium tabular-nums">
                      {show(row.now)}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-3">
                    <span className="block flex-1">
                      <Bar share={(row.before / max) * 0.98} quiet />
                    </span>
                    <span className="w-[5.5rem] shrink-0 text-right text-sm text-muted tabular-nums">
                      {show(row.before)}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {year === 2026 && (
          <p className="mt-4 border-t border-line pt-4 text-sm text-muted">{copy.partialNote}</p>
        )}
      </Frame>
      <Reading>
        {copy.reading({
          year,
          measure: copy.measures[measure],
          total: show(total),
          change: totalBefore ? total / totalBefore - 1 : 0,
          ahead: rows.filter((r) => r.now > r.before).length,
          months: rows.length,
        })}
      </Reading>
      <Advice>{copy.advice}</Advice>
    </Section>
  );
}

/* 2. Mix */

type MixMeasure = "revenue" | "units";

// Shares under 1% keep one decimal, so a small part type never reads as 0%.
const smallShare = (share: number) =>
  share < 0.01 ? `${(share * 100).toFixed(1)}%` : percent(share);

function Mix() {
  const copy = report.mix;
  const [measure, setMeasure] = useState<MixMeasure>("revenue");
  const show = measure === "revenue" ? money : count;

  const parts = [...sales.partTypes].sort((a, b) => b[measure] - a[measure]);
  const total = parts.reduce((sum, p) => sum + p[measure], 0);
  const max = parts[0][measure];

  const byRevenue = [...sales.partTypes].sort((a, b) => b.revenue - a.revenue);
  const [first, second] = byRevenue;
  const allRevenue = byRevenue.reduce((sum, p) => sum + p.revenue, 0);
  const allUnits = byRevenue.reduce((sum, p) => sum + p.units, 0);
  const cheapest = [...sales.partTypes].sort(
    (a, b) => a.revenue / a.units - b.revenue / b.units,
  )[0];

  return (
    <Section id="mix" title={copy.title}>
      <Lead>{copy.lead}</Lead>
      <Controls>
        <Choice
          label={copy.measureLabel}
          value={measure}
          onChange={setMeasure}
          options={[
            { value: "revenue", label: copy.measures.revenue },
            { value: "units", label: copy.measures.units },
          ]}
        />
      </Controls>
      <Frame>
        <table className="w-full border-collapse text-[0.95rem]">
          <caption className="sr-only">
            {copy.measures[measure]} by part type, with each type&apos;s share. Sample data.
          </caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Part type</th>
              <th scope="col">{copy.measures[measure]}</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part) => (
              <tr key={part.name} className="block py-2 sm:table-row sm:py-0">
                <th
                  scope="row"
                  className="block pb-1 text-left align-middle font-normal sm:table-cell sm:w-[13rem] sm:py-[0.45rem] sm:pr-4"
                >
                  {part.name}
                </th>
                <td className="block align-middle sm:table-cell sm:py-[0.45rem]">
                  <div className="flex items-center gap-3">
                    <span className="block flex-1">
                      <Bar share={part[measure] / max} />
                    </span>
                    <span className="w-[9.5rem] shrink-0 text-right tabular-nums">
                      <span className="font-semibold">{smallShare(part[measure] / total)}</span>
                      <span className="text-muted"> {show(part[measure])}</span>
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Frame>
      <Reading>
        {measure === "revenue"
          ? copy.reading({
              first: first.name,
              second: second.name.toLowerCase(),
              revenueShare: (first.revenue + second.revenue) / allRevenue,
              unitShare: (first.units + second.units) / allUnits,
            })
          : copy.unitReading({
              first: first.name.toLowerCase(),
              firstPrice: money(first.revenue / first.units),
              small: cheapest.name.toLowerCase(),
              times: Math.round(
                first.revenue / first.units / (cheapest.revenue / cheapest.units),
              ),
            })}
      </Reading>
      <Advice>{copy.advice}</Advice>
    </Section>
  );
}

/* 3. Accounts */

type Group = "all" | "shop" | "individual";
const TOP_ROWS = 10;
const TOP_SHARE = 5;

function Accounts() {
  const copy = report.accounts;
  const [group, setGroup] = useState<Group>("all");

  const ranked = sales.customers
    .filter((c) => group === "all" || c.type === group)
    .sort((a, b) => b.spend - a.spend);
  const total = ranked.reduce((sum, c) => sum + c.spend, 0);
  const max = ranked[0].spend;
  const running = ranked.map((_, i) =>
    ranked.slice(0, i + 1).reduce((sum, c) => sum + c.spend, 0),
  );
  const shown = ranked.slice(0, TOP_ROWS);
  const rest = ranked.slice(TOP_ROWS);
  const top = Math.min(TOP_SHARE, ranked.length);

  return (
    <Section id="accounts" title={copy.title}>
      <Lead>{copy.lead}</Lead>
      <Controls>
        <Choice
          label={copy.groupLabel}
          value={group}
          onChange={setGroup}
          options={(["all", "shop", "individual"] as const).map((g) => ({
            value: g,
            label: copy.groups[g],
          }))}
        />
      </Controls>
      <Frame>
        <table className="w-full border-collapse text-[0.95rem]">
          <caption className="sr-only">
            Top accounts by lifetime spend, with a running share of the total. Sample data.
          </caption>
          <thead className="sr-only sm:not-sr-only">
            <tr className="text-left text-sm text-muted">
              <th scope="col" className="pb-2 font-normal">Account</th>
              <th scope="col" className="pb-2 font-normal">Spend</th>
              <th scope="col" className="pb-2 text-right font-normal">Running share</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((account, i) => (
              <tr
                key={account.name}
                className="block border-t border-line py-2.5 sm:table-row sm:py-0"
              >
                <th
                  scope="row"
                  className="block pb-1 text-left align-middle font-normal sm:table-cell sm:w-[17rem] sm:py-2 sm:pr-4"
                >
                  {account.name}
                  <span className="text-muted">, {account.city}</span>
                </th>
                <td className="block align-middle sm:table-cell sm:py-2">
                  <div className="flex items-center gap-3">
                    <span className="block flex-1">
                      <Bar share={account.spend / max} />
                    </span>
                    <span className="w-[5.5rem] shrink-0 text-right tabular-nums">
                      {money(account.spend)}
                    </span>
                  </div>
                </td>
                <td className="block pt-0.5 text-sm text-muted tabular-nums sm:table-cell sm:w-[7.5rem] sm:py-2 sm:pl-4 sm:text-right sm:text-[0.95rem] sm:text-ink">
                  <span className="sm:hidden">Running share </span>
                  {percent(running[i] / total)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 border-t border-line pt-4 text-sm text-muted">
          {rest.length > 0 &&
            `${copy.rest({
              accounts: rest.length,
              spend: money(rest.reduce((sum, c) => sum + c.spend, 0)),
            })} `}
          {copy.typeNote}
        </p>
      </Frame>
      <Reading>
        {copy.reading({
          top,
          total: ranked.length,
          share: running[top - 1] / total,
          group: copy.groupNames[group],
        })}
      </Reading>
      <Advice>{copy.advice}</Advice>
    </Section>
  );
}

/* 4. Quiet accounts */

type Cutoff = 90 | 365 | 730;

function Quiet() {
  const copy = report.quiet;
  const [cutoff, setCutoff] = useState<Cutoff>(365);

  const allRevenue = sales.customers.reduce((sum, c) => sum + c.spend, 0);
  const list: Account[] = sales.customers
    .filter((c) => c.orders > 1 && c.daysSince > cutoff)
    .sort((a, b) => b.spend - a.spend);
  const spend = list.reduce((sum, c) => sum + c.spend, 0);

  return (
    <Section id="quiet" title={copy.title}>
      <Lead>{copy.lead}</Lead>
      <Controls>
        <Choice
          label={copy.cutoffLabel}
          value={cutoff}
          onChange={setCutoff}
          options={([90, 365, 730] as const).map((c) => ({
            value: c,
            label: copy.cutoffs[c],
          }))}
        />
      </Controls>
      <Frame>
        <table className="w-full border-collapse text-[0.95rem]">
          <caption className="sr-only">
            Repeat customers with no purchase inside the cutoff, largest first. Sample data.
          </caption>
          <thead className="sr-only sm:not-sr-only">
            <tr className="text-left text-sm text-muted">
              <th scope="col" className="pb-2 font-normal">Account</th>
              <th scope="col" className="pb-2 font-normal">Last purchase</th>
              <th scope="col" className="pb-2 text-right font-normal">Orders</th>
              <th scope="col" className="pb-2 text-right font-normal">Spend</th>
            </tr>
          </thead>
          <tbody>
            {list.map((account) => (
              <tr
                key={account.name}
                className="block border-t border-line py-2.5 sm:table-row sm:py-0"
              >
                <th
                  scope="row"
                  className="block text-left align-middle font-normal sm:table-cell sm:py-2 sm:pr-4"
                >
                  {account.name}
                  <span className="text-muted">, {account.city}</span>
                </th>
                <td className="inline text-sm text-muted sm:table-cell sm:py-2 sm:pr-4 sm:text-[0.95rem] sm:text-ink">
                  <span className="sm:hidden">Last bought </span>
                  {monthOf(account.last)}
                  <span className="sm:hidden">, </span>
                </td>
                <td className="inline text-sm text-muted tabular-nums sm:table-cell sm:py-2 sm:text-right sm:text-[0.95rem] sm:text-ink">
                  {count(account.orders)}
                  <span className="sm:hidden"> orders, </span>
                </td>
                <td className="inline text-sm font-medium tabular-nums sm:table-cell sm:py-2 sm:pl-4 sm:text-right sm:text-[0.95rem]">
                  {money(account.spend)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Frame>
      <Reading>
        {copy.reading({
          accounts: list.length,
          cutoff: copy.cutoffs[cutoff],
          spend: money(spend),
          share: spend / allRevenue,
        })}
      </Reading>
      <Advice>{copy.advice}</Advice>
    </Section>
  );
}

/* 5. Shelf */

const supplyOf = (part: { onHand: number; soldLast12: number }) =>
  part.onHand / part.soldLast12;

function Shelf() {
  const copy = report.shelf;
  const parts = [...stock.partTypes].sort((a, b) => supplyOf(b) - supplyOf(a));
  const [name, setName] = useState(parts[0].name);
  const picked = parts.find((p) => p.name === name) ?? parts[0];
  const maxSupply = supplyOf(parts[0]);
  const maxAge = Math.max(...picked.ages.map((a) => a.units));
  const old = picked.ages[picked.ages.length - 1].units / picked.onHand;

  return (
    <Section id="shelf" title={copy.title}>
      <Lead>{copy.lead}</Lead>
      <Frame>
        <table className="w-full border-collapse text-[0.95rem]">
          <caption className="sr-only">
            Years of supply by part type: units on hand divided by units sold in the last 12
            months. Sample data.
          </caption>
          <thead className="sr-only sm:not-sr-only">
            <tr className="text-left text-sm text-muted">
              <th scope="col" className="pb-2 font-normal">Part type</th>
              <th scope="col" className="pb-2 text-right font-normal">On hand</th>
              <th scope="col" className="pb-2 text-right font-normal">Sold, 12 months</th>
              <th scope="col" className="pb-2 pl-6 font-normal">Years of supply</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part) => {
              const on = part.name === picked.name;
              return (
                <tr
                  key={part.name}
                  className={`block border-t border-line py-2.5 sm:table-row sm:py-0 ${
                    on ? "bg-mist" : ""
                  }`}
                >
                  <th
                    scope="row"
                    className="block text-left align-middle font-normal sm:table-cell sm:w-[13.5rem] sm:py-1"
                  >
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setName(part.name)}
                      className={`min-h-[2.75rem] px-2 text-left underline decoration-line decoration-1 underline-offset-4 hover:decoration-ink ${
                        on ? "font-semibold decoration-accent" : ""
                      }`}
                    >
                      {part.name}
                    </button>
                  </th>
                  <td className="inline pl-2 text-sm text-muted tabular-nums sm:table-cell sm:py-1 sm:pl-0 sm:text-right sm:text-[0.95rem] sm:text-ink">
                    {count(part.onHand)}
                    <span className="sm:hidden"> on hand, </span>
                  </td>
                  <td className="inline text-sm text-muted tabular-nums sm:table-cell sm:py-1 sm:text-right sm:text-[0.95rem] sm:text-ink">
                    {count(part.soldLast12)}
                    <span className="sm:hidden"> sold in 12 months</span>
                  </td>
                  <td className="block px-2 pt-1 align-middle sm:table-cell sm:py-1 sm:pl-6 sm:pr-2">
                    <div className="flex items-center gap-3">
                      <span className="block flex-1">
                        <Bar share={supplyOf(part) / maxSupply} />
                      </span>
                      <span className="w-[5rem] shrink-0 text-right font-medium tabular-nums">
                        {years(supplyOf(part))}
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-4 border-t border-line pt-4 text-sm text-muted">
          {copy.overall({
            over: parts.filter((p) => supplyOf(p) > 2).length,
            total: parts.length,
          })}
        </p>
      </Frame>

      <Frame>
        <table className="w-full border-collapse text-[0.95rem]">
          <caption className="mb-4 text-left">
            <span className="display block text-xl">{picked.name}: age of the stock</span>
            <span className="mt-1 block text-sm text-muted">Sample data, counted in units</span>
          </caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Time on the shelf</th>
              <th scope="col">Units</th>
            </tr>
          </thead>
          <tbody>
            {picked.ages.map((age) => (
              <tr key={age.name}>
                <th
                  scope="row"
                  className="w-[42%] py-[0.4rem] pr-4 text-left align-middle font-normal sm:w-[13rem]"
                >
                  {age.name}
                </th>
                <td className="py-[0.4rem] align-middle">
                  <div className="flex items-center gap-3">
                    <span className="block flex-1">
                      <Bar share={(age.units / maxAge) * 0.9} />
                    </span>
                    <span className="w-10 shrink-0 text-right tabular-nums">
                      {count(age.units)}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Frame>
      <Reading>
        {copy.reading({
          name: picked.name,
          onHand: picked.onHand,
          sold: picked.soldLast12,
          supply: supplyOf(picked),
          old,
        })}
      </Reading>
      <Advice>{copy.advice}</Advice>
    </Section>
  );
}

export function YardReport() {
  return (
    <>
      <Growth />
      <Mix />
      <Accounts />
      <Quiet />
      <Shelf />
    </>
  );
}
