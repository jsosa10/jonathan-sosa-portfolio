import sales from "./data/yard-report.json";
import stock from "./data/yard-stock.json";

// The interactive report at /reports/yard-performance.
// All of its words live here. The numbers come from two files in
// content/data: yard-report.json (fictional sales and customers, taken from
// the seeded sample dataset behind the dashboard screenshots) and
// yard-stock.json (a fictional shelf count written by
// scripts/make-stock-sample.mjs). No client figure is in either file.

export const reportData = { sales, stock };

export type Account = (typeof sales.customers)[number];
export type StockPart = (typeof stock.partTypes)[number];

const whole = new Intl.NumberFormat("en-US");
export const count = (n: number) => whole.format(n);
export const money = (n: number) => `$${whole.format(Math.round(n))}`;
export const percent = (share: number) => `${Math.round(share * 100)}%`;
export const years = (n: number) => `${n.toFixed(1)} years`;

export const report = {
  href: "/reports/yard-performance",
  title: "Yard performance report",
  kicker: "Interactive report, Villanueva Auto",
  intro:
    "Five questions an owner asks about a parts yard, answered from invoice and stock records. Change a control and the chart, the list and the reading under it all follow.",
  sampleNote:
    "This report runs on a fictional yard. Sales and customers come from the seeded sample dataset behind the dashboard screenshots, and the shelf count was generated for this page. Account names are placeholders. The client's real figures are not shown anywhere on this site.",
  back: { href: "/work/business-performance-analytics", label: "Back to the case study" },
  adviceLabel: "What I would do",

  growth: {
    title: "Is the business growing?",
    lead: "Each month is set against the same month a year earlier. A slow winter then reads as a slow winter and not as a decline.",
    yearLabel: "Year",
    measureLabel: "Measure",
    measures: { revenue: "Revenue", invoices: "Invoices" },
    partialNote:
      "2026 runs through June here. July was still in progress when the data was pulled, so it is left out.",
    reading: (a: {
      year: number;
      measure: string;
      total: string;
      change: number;
      ahead: number;
      months: number;
    }) => {
      const direction =
        Math.round(a.change * 100) === 0
          ? "level with"
          : a.change > 0
            ? `up ${percent(a.change)} on`
            : `down ${percent(-a.change)} on`;
      return `${a.measure} for ${a.year} came to ${a.total}, ${direction} the same months of ${a.year - 1}. ${a.ahead} of ${a.months} months beat the same month a year earlier.`;
    },
    advice:
      "Judge a month against the same month last year. Comparing it with the month before punishes every seasonal dip and rewards every rebound, and neither says much about the business.",
  },

  mix: {
    title: "What carries the business?",
    lead: "Revenue and unit counts tell different stories about the same shelf. Switch between them.",
    measureLabel: "Measure",
    measures: { revenue: "Revenue", units: "Units sold" },
    reading: (a: { first: string; second: string; revenueShare: number; unitShare: number }) =>
      `${a.first} and ${a.second} bring ${percent(a.revenueShare)} of revenue from ${percent(a.unitShare)} of the units sold. The other six part types share what is left.`,
    unitReading: (a: { first: string; firstPrice: string; small: string; times: number }) =>
      `Counted in units, the small parts look busier than they are. An average ${a.first} sale brings ${a.firstPrice}, about ${a.times} times an average ${a.small} sale.`,
    advice:
      "Put buying money and pricing attention on the two part types that carry the revenue. Stock the small parts as a convenience for regular customers, and keep that stock lean.",
  },

  accounts: {
    title: "Who does the yard depend on?",
    lead: "Accounts ranked by what they have spent, with a running share of the total beside each one.",
    groupLabel: "Accounts",
    groups: { all: "All", shop: "Shops", individual: "Individuals" },
    groupNames: { all: "all accounts", shop: "shops", individual: "individuals" },
    typeNote:
      "Whether a buyer is a shop or an individual is inferred from the name, so treat the split as an estimate.",
    reading: (a: { top: number; total: number; share: number; group: string }) =>
      `Among ${a.group}, the top ${a.top} of ${a.total} bring ${percent(a.share)} of ${a.group === "all accounts" ? "the revenue" : "that group's revenue"}.`,
    rest: (a: { accounts: number; spend: string }) =>
      `${a.accounts} more accounts spent ${a.spend} between them.`,
    advice:
      "Give each of the largest accounts a named owner on the sales desk and a regular check in. When this few buyers carry this much revenue, losing one is the biggest risk on the page.",
  },

  quiet: {
    title: "Who went quiet?",
    lead: "Repeat customers whose last purchase is older than the cutoff, largest first. Buyers with a single purchase are left out, because one order is not a habit.",
    cutoffLabel: "No purchase in over",
    cutoffs: { 90: "90 days", 365: "A year", 730: "Two years" },
    reading: (a: { accounts: number; cutoff: string; spend: string; share: number }) =>
      `${a.accounts} repeat customers have not bought in over ${a.cutoff.toLowerCase()}. They spent ${a.spend} while they were active, which is ${percent(a.share)} of all revenue on record.`,
    advice:
      "Work the list from the top, and start with the shortest cutoff. I would call an account that stopped three months ago before one that left two years ago, because the reason is usually still fixable.",
  },

  shelf: {
    title: "What sits on the shelf?",
    lead: "Units on hand divided by units sold in the last 12 months gives the years of supply at the current pace. Pick a part type to see how old that stock is.",
    partLabel: "Part type",
    reading: (a: { name: string; onHand: number; sold: number; supply: number; old: number }) =>
      `${a.name}: ${count(a.onHand)} on hand against ${count(a.sold)} sold in the last 12 months. That is ${years(a.supply)} of supply, and ${percent(a.old)} of those units have sat for over a year.`,
    overall: (a: { over: number; total: number }) =>
      `${a.over} of ${a.total} part types hold more than two years of supply.`,
    advice:
      "Stop buying any part type that already holds more than two years of supply, and mark down the units that have sat for over a year. The shelf space and the cash go back to the parts that move.",
  },

  method: {
    title: "About the data",
    points: [
      "Sales and customers: 1,076 fictional invoices from July 2022 to July 2026, written by a seeded random generator so the dataset is identical on every run.",
      "Shelf count: generated for this page by a second seeded script. Part types that sell slowly were given deeper stock on purpose, so the report has something to find.",
      "Every figure on this page is recalculated in the browser from those two files when a control changes.",
      "The live version of this analysis reads the yard's real records inside the admin console. Those figures stay with the client.",
    ],
  },
};
