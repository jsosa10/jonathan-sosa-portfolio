// Writes content/data/yard-stock.json: a fictional shelf count for the
// interactive report at /reports/yard-performance.
//
// Nothing here comes from a real inventory. The script reads the sample
// sales in content/data/yard-report.json, decides how many units of each
// part type sit on the shelf, and gives every unit an invented age.
// The random generator has a fixed seed, so the file is identical on
// every run:  node scripts/make-stock-sample.mjs

import { readFileSync, writeFileSync } from "node:fs";

const SEED = 20261206;

// Small seeded generator (mulberry32).
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = seeded(SEED);

// How the sample yard stocks each part type: years of supply to aim for,
// and the typical age of a unit in days. Large parts turn over. Small
// parts pile up, which is the pattern the report is built to expose.
const plan = {
  "Engine assembly": { years: 0.8, typicalAge: 150 },
  Transmission: { years: 1.3, typicalAge: 230 },
  "Cylinder head": { years: 1.9, typicalAge: 320 },
  "Transfer case": { years: 1.6, typicalAge: 280 },
  "Rear axle assembly": { years: 1.4, typicalAge: 260 },
  "Engine control module": { years: 4.6, typicalAge: 620 },
  Alternator: { years: 3.1, typicalAge: 480 },
  "Starter motor": { years: 5.2, typicalAge: 700 },
};

const buckets = [
  { name: "Under 90 days", max: 89 },
  { name: "90 to 180 days", max: 180 },
  { name: "181 to 365 days", max: 365 },
  { name: "Over a year", max: Infinity },
];

const report = JSON.parse(
  readFileSync(new URL("../content/data/yard-report.json", import.meta.url)),
);

const partTypes = report.partTypes.map((part) => {
  const { years, typicalAge } = plan[part.name];
  const jitter = 0.9 + random() * 0.2;
  const onHand = Math.max(4, Math.round(part.unitsLast12 * years * jitter));
  const ages = buckets.map((b) => ({ name: b.name, units: 0 }));
  for (let i = 0; i < onHand; i++) {
    // Exponential spread around the typical age, capped at four years.
    const days = Math.min(1460, Math.round(-Math.log(1 - random()) * typicalAge));
    ages[buckets.findIndex((b) => days <= b.max)].units += 1;
  }
  return { name: part.name, onHand, soldLast12: part.unitsLast12, ages };
});

const out = { asOf: report.asOf, seed: SEED, partTypes };
writeFileSync(
  new URL("../content/data/yard-stock.json", import.meta.url),
  JSON.stringify(out, null, 1) + "\n",
);
console.log(
  partTypes
    .map((p) => `${p.name}: ${p.onHand} on hand, ${p.soldLast12} sold in 12 months`)
    .join("\n"),
);
