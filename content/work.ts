import audit from "./data/equipment-audit.json";

// Case studies. Each one becomes a page at /work/<slug>.
// "group" decides the home page section: "analysis" or "build".
// Numbers here were counted from the project repositories or their own notes.
// See docs/CLAIMS.md for where each figure came from.

export type Shot = {
  src: string;
  alt: string;
  caption: string;
  kind: "desktop" | "phone";
};

export type ChartRow = { name: string; value: number; total?: number };

export type Chart = {
  // "bars" ranks values. "meters" shows each value as a share of its total.
  kind: "bars" | "meters";
  title: string;
  caption: string;
  unit: string;
  rows: ChartRow[];
};

export type CaseStudy = {
  slug: string;
  // Which section of the home page it appears in.
  group: "analysis" | "build";
  // Who the work was for. Shown above the title.
  client: string;
  // A few words for the strip of screenshots on the home page.
  short: string;
  liveUrl?: string;
  liveLabel?: string;
  // A public repository with the code behind the case study.
  repoUrl?: string;
  title: string;
  summary: string;
  role: string;
  timeline: string;
  status: string;
  stack: string[];
  cover: Shot;
  // Optional different image for the home page list.
  card?: Shot;
  // Shown in a highlighted note under the cover when the page uses made up data.
  sampleNote?: string;
  problem: string[];
  built: { title: string; text: string }[];
  decisions: { title: string; text: string }[];
  flow: { label: string; detail: string }[];
  charts?: Chart[];
  // Draw a live panel on the home page in place of the card screenshot.
  panel?: "audit";
  // An optional interactive report that goes with the case study.
  report?: { href: string; label: string; text: string };
  // An optional code sample, shown under "How it fits together".
  sample?: { title: string; caption: string; code: string };
  shots: Shot[];
  next?: string[];
};

const img = (file: string) => `/work/villanueva/${file}.webp`;
const shot = (folder: string, file: string) => `/work/${folder}/${file}.webp`;

// The three clients behind the "Client work" section.
export const clients = [
  {
    name: "Villanueva Auto",
    about: "Used auto parts recycler with yards in Salinas and Riverside",
    built:
      "Inventory API, public site, AI chat and admin console: 31 pages and 70 API routes, in English and Spanish",
    url: "https://www.villanuevaautoinc.com",
    label: "villanuevaautoinc.com",
  },
  {
    name: "Jr's Heating & Air",
    about: "Heating and air contractor in Gilroy",
    built: "Website with a built in booking calendar and lead capture",
    url: "https://jrsheatingandair.com",
    label: "jrsheatingandair.com",
  },
  {
    name: "Four Seasons Painting",
    about: "Painting contractor in San Jose",
    built: "Website with a job photo gallery and quote requests",
    url: "https://fourseasonspaintinginc.com",
    label: "fourseasonspaintinginc.com",
  },
];

const VILLANUEVA_SAMPLE_NOTE =
  "Screenshots of the admin console use a fictional sample dataset. Names are placeholders and phone numbers are reserved test numbers. The client's real figures are not shown anywhere on this site.";

export const caseStudies: CaseStudy[] = [
  {
    slug: "business-performance-analytics",
    group: "analysis",
    client: "Villanueva Auto",
    short: "Sales and customer analytics",
    title: "Business performance analytics for a salvage yard",
    summary:
      "Six dashboards that turn years of invoice records into answers an owner can act on: what sells, who buys, who stopped buying and where they are.",
    role: "Analyst and builder. I defined the metrics, wrote the specification and the SQL, validated the numbers and shipped the dashboards.",
    timeline: "June to September 2026",
    status: "Live in the admin console",
    report: {
      href: "/reports/yard-performance",
      label: "Open the interactive report",
      text: "Five questions about the yard, answered on sample data. Change a control and the numbers follow.",
    },
    stack: [
      "SQL Server",
      "Node.js",
      "Express",
      "Next.js",
      "TypeScript",
      "Recharts",
      "Leaflet",
    ],
    sampleNote: VILLANUEVA_SAMPLE_NOTE,
    cover: {
      src: img("analytics-sales"),
      alt: "Sales dashboard with five KPI cards and a revenue and profit trend chart over twelve months",
      caption:
        "Sales tab. KPI cards compare against the prior period and the trend chart drills from months into days. Sample data.",
      kind: "desktop",
    },
    card: {
      src: img("analytics-customers"),
      alt: "Customer segmentation tab with tier bar chart and a shops versus individuals donut chart",
      caption: "Customer tiers. Sample data.",
      kind: "desktop",
    },
    problem: [
      "The yard's sales history sat inside PowerLink, a third party yard management system with a SQL Server database underneath. The only reports were the ones the vendor screens offered.",
      "The goal was quick answers to plain questions. Which parts carry the margin? Which good customers have gone quiet? Is this month ahead of the last one? None of that should require SQL.",
    ],
    built: [
      {
        title: "One shared SQL foundation",
        text: "A single read only query joins invoices, line items and customers. Every endpoint aggregates from that one projection, so two tabs can never disagree about revenue.",
      },
      {
        title: "Sales and parts",
        text: "Revenue, profit and margin with change against the prior period. A trend chart that drills from year to month to day. Payment mix, a part leaderboard and a margin ranking.",
      },
      {
        title: "Customer tiers",
        text: "Each customer is scored on recency, frequency and spend, then placed in one of five tiers. The labels are plain words on purpose: Champions, Loyal, Drifting away, Gone quiet and Bought once.",
      },
      {
        title: "A call list for lost accounts",
        text: "Customers who used to buy and stopped, sorted by lifetime value so the biggest accounts get called first. Each row has tap to call.",
      },
      {
        title: "Markets",
        text: "A map of revenue by city, with a closer view of each market.",
      },
      {
        title: "Captions in plain language",
        text: "Under each chart, one sentence says what to look for. The dashboards were designed for readers who do not live in spreadsheets.",
      },
    ],
    decisions: [
      {
        title: "Build on fictional data first",
        text: "I generated a fictional dataset with a seeded random generator, so it is identical on every run. Charts and tests were built against it without touching production. If the live API is unreachable, the dashboards fall back to it and say so with a visible badge.",
      },
      {
        title: "Cache rows, not totals",
        text: "Views by part type, city and customer all need fresh aggregation. The middleware caches one compact set of rows for six hours and aggregates on request, which takes milliseconds at this size.",
      },
      {
        title: "Validate before trusting",
        text: "Before the switch from sample to live data I checked revenue, margin, customer counts and category mix against direct SQL. Two open questions, the cost basis and the phone field, were settled on the live database instead of guessed.",
      },
      {
        title: "Rules that change the answer",
        text: "Anonymous counter sales carry a walk in label, so they are not mistaken for one loyal customer. Taking them out of the customer tiers is specified and not yet built. Whether a buyer is a shop or an individual is inferred from the name and labeled as an estimate that staff can correct.",
      },
    ],
    flow: [
      {
        label: "PowerLink",
        detail: "SQL Server in the yard office. Read only login.",
      },
      {
        label: "Middleware",
        detail: "Node.js aggregators for sales and customers. Six hour cache.",
      },
      {
        label: "Proxy routes",
        detail:
          "Next.js server routes check the staff role, add the API key and fall back to sample data.",
      },
      { label: "Dashboards", detail: "Six tabs in the admin console." },
    ],
    shots: [
      {
        src: img("analytics-customers"),
        alt: "Customer segmentation tab with tier bar chart and a shops versus individuals donut chart",
        caption:
          "Customer tiers in plain words, with a one line reading guide under each chart. Sample data.",
        kind: "desktop",
      },
      {
        src: img("analytics-winback"),
        alt: "Call list table of customers who stopped buying, sorted by lifetime value",
        caption:
          "The call list. Account names are placeholders and phone numbers are reserved test numbers.",
        kind: "desktop",
      },
      {
        src: img("analytics-parts"),
        alt: "Parts analysis tab with revenue by part type as horizontal bars",
        caption:
          "Revenue by part type. Clicking a bar opens that part's month by month trend. Sample data.",
        kind: "desktop",
      },
    ],
    next: [
      "Cohort retention curves by first purchase month",
      "Customer lifetime value forecasting",
      "Inventory turn velocity by part type",
      "Alerts when daily revenue moves outside its normal range",
    ],
  },
  {
    slug: "live-inventory-search",
    group: "build",
    client: "Villanueva Auto",
    short: "Inventory API and live parts search",
    liveUrl: "https://www.villanuevaautoinc.com/inventory",
    liveLabel: "villanuevaautoinc.com/inventory",
    title: "Inventory API and live parts search on a legacy SQL Server system",
    summary:
      "A read only API in front of the yard's SQL Server system, and the public parts search built on it. Customers see real stock with photos and fitment, hold a part without paying, and the search keeps working when the office PC goes offline.",
    role: "Analyst and builder. I mapped the PowerLink and Hollander schemas with read only queries, designed the API and the search, and ran the launch checks.",
    timeline: "June to November 2026",
    status: "Live on the public site",
    stack: [
      "SQL Server",
      "Node.js",
      "Express",
      "Cloudflare Tunnel",
      "Next.js",
      "TypeScript",
      "Supabase",
      "Resend",
      "Playwright",
      "GitHub Actions",
    ],
    cover: {
      src: img("inventory-search"),
      alt: "Inventory page with a year, make and model search bar and a three step guide to reserving a part",
      caption:
        "The public inventory page. Search by vehicle or by stock number.",
      kind: "desktop",
    },
    problem: [
      "Stock lived in PowerLink on a PC in the yard office, and the website could not see it. The public catalog was a static placeholder.",
      "PowerLink is a vendor's product. The connection could read it and change nothing, and it had to keep customer records and internal prices away from the public internet.",
      "The result had to work in two languages and be honest when the connection drops.",
    ],
    built: [
      {
        title: "A read only API beside the database",
        text: "A Node.js service on the office PC signs in with a read only account, loads about 8,700 parts in stock into memory and refreshes them every 30 minutes. Requests are answered from that copy, so a customer's search never touches the yard's database.",
      },
      {
        title: "Four endpoints",
        text: "A paged feed, a search by year, make, model, part type or stock number, part photos in three sizes, and a public status check that reports health without exposing folder paths or error text.",
      },
      {
        title: "Fitment from the Hollander database",
        text: "Each part carries the years and models it fits, the vendor's description and the OEM part numbers, read from the Hollander Interchange database on the same server. Hollander's benchmark prices are stripped before anything leaves the API.",
      },
      {
        title: "Photos matched by the database",
        text: "Photos are linked to parts through PowerLink's own image table, not by guessing from file names. They are served from a nightly mirror plus an archive of older shots, and resized on first request.",
      },
      {
        title: "Locked to the website's server",
        text: "The API is published through a secure tunnel. The feed and the search need a key that only the website's server holds, and the public route that uses it can reach three inventory endpoints and nothing else.",
      },
      {
        title: "Limits, caching and timeouts",
        text: "Each visitor has a request budget. A repeat request gets a short reply that nothing changed, replies are compressed, and a request that runs too long gets a clear retry message.",
      },
      {
        title: "Search by vehicle",
        text: "Year, make and model, then part categories with counts, filters for location, photos and price, and a stock number lookup. Every screen exists in English and Spanish.",
      },
      {
        title: "Reserve without paying",
        text: "A customer can hold a part for a set time. Holds are capped at three per customer, confirmed by email and expire without a scheduler job.",
      },
      {
        title: "Two yards, one catalog",
        text: "Riverside stock joined Salinas in the same search, with its own hours, phone number and pickup rules.",
      },
      {
        title: "A fallback that says so",
        text: "If the API is unreachable, the site serves the latest catalog snapshot and shows a notice asking the customer to call and confirm.",
      },
    ],
    decisions: [
      {
        title: "Read only by design",
        text: "The connection can read stock and nothing else. The schema research ran the same way: every statement was a read, and every test of a stored procedure ran inside a transaction that was rolled back.",
      },
      {
        title: "A handwritten file, checked against the source",
        text: "The site first used a file written by hand to say which years each engine fits. Checked against the Hollander data, it was wrong for at least one engine: it said 2015 to 2017 where Hollander says 2015 and 2016. Live lookups replaced the file.",
      },
      {
        title: "A join that listed parts twice",
        text: "Matching parts to makes on the model name alone added 216 duplicate rows to a feed of 8,692 parts, because some model names map to two make codes across years. Matching on year and name together fixed it.",
      },
      {
        title: "Count before locking",
        text: "The API counts feed and search calls with and without the key and logs the first call from each caller that arrives without one. That made it possible to require the key without breaking the website.",
      },
      {
        title: "Fail soft",
        text: "If the Hollander lookup or a photo scan fails during a refresh, the API keeps the last good result and marks it stale. A side lookup never takes the inventory down.",
      },
      {
        title: "Clean the data at the edge",
        text: "The website's server passes on a fixed list of fields. Wholesale prices, shelf codes and internal grades never reach a browser, VINs are stripped from notes, and raw part codes are mapped to readable names.",
      },
      {
        title: "Watch the feed",
        text: "Every five minutes a check reads the status endpoint. It emails when the API stops answering, holds fewer than 5,000 parts or has not refreshed in 90 minutes, warns when the office PC runs low on disk, and emails again on recovery.",
      },
      {
        title: "Launch gates",
        text: "Before launch, a scripted pass checked twelve pages in both languages at four screen widths. Accessibility scores went from the low 80s to 100 on every public page.",
      },
    ],
    flow: [
      {
        label: "PowerLink",
        detail: "The yard's SQL Server system, with the Hollander database beside it.",
      },
      {
        label: "Inventory API",
        detail:
          "Read only Node.js service. Catalog held in memory, refreshed every 30 minutes.",
      },
      {
        label: "Secure tunnel",
        detail: "Publishes the API without opening the office network.",
      },
      {
        label: "Website server",
        detail:
          "Adds the key, limits the public route to three endpoints and passes on public fields only.",
      },
      {
        label: "Customer",
        detail: "Search, part page and reservation in English or Spanish.",
      },
    ],
    sample: {
      title: "What the page receives for one part",
      caption:
        "Example values. This is the shape of one part after the website's server has dropped internal prices, shelf codes and grades.",
      code: `{
  "InventoryID": 104512,
  "StockNumber": "1047",
  "ModelYear": 2013,
  "MakeDesc": "HONDA",
  "ModelName": "ACCORD",
  "PartTypeDescription": "Engine Assembly",
  "RetailPrice": 1250,
  "Mileage": 98000,
  "yard": "Salinas",
  "HasImages": true,
  "Images": ["/api/inventory/images/104512_01.jpg"],
  "fitment": {
    "source": "interchange",
    "matchType": "exact",
    "yearFrom": 2013,
    "yearTo": 2017,
    "models": [
      { "make": "HONDA", "model": "HONDA ACCORD", "yearFrom": 2013, "yearTo": 2017 }
    ]
  }
}`,
    },
    shots: [
      {
        src: img("inventory-results"),
        alt: "Search results for a 2013 Honda Accord with part category tiles, filters and a notice that live availability is unavailable",
        caption:
          "Results for one vehicle, shown here in fallback mode. The yellow notice appears when the API cannot be reached.",
        kind: "desktop",
      },
      {
        src: img("site-home"),
        alt: "Home page of the Villanueva Auto website with a quote button and an inventory search button",
        caption: "The public home page, with the seasonal theme switched on by date.",
        kind: "desktop",
      },
      {
        src: img("inventory-es-phone"),
        alt: "Spanish inventory page on a phone",
        caption: "The same search in Spanish on a phone.",
        kind: "phone",
      },
    ],
    next: [
      "Deposits at reservation time",
      "Use the search log to find vehicles people look for and do not find",
      "Photo coverage tracking by part type",
    ],
  },
  {
    slug: "bilingual-chat-and-lead-routing",
    group: "build",
    client: "Villanueva Auto",
    short: "AI chat assistant and lead routing",
    liveUrl: "https://www.villanuevaautoinc.com",
    liveLabel: "villanuevaautoinc.com",
    title: "Bilingual AI chat assistant and lead routing for a sales team",
    summary:
      "An assistant that answers customers in English or Spanish from the shop's own rules, hands off to a person when it should, and turns every conversation into a tracked lead.",
    role: "Analyst and builder. I wrote the design proposal, set the rules the assistant follows, and built the queue, the pipeline and the reporting.",
    timeline: "June to November 2026",
    status: "Live on the public site and in the admin console",
    stack: [
      "Claude API",
      "Next.js",
      "TypeScript",
      "Supabase",
      "Postgres",
      "Web Push",
      "Resend",
      "Playwright",
      "GitHub Actions",
      "Google Ads",
    ],
    sampleNote: VILLANUEVA_SAMPLE_NOTE,
    cover: {
      src: img("leads-pipeline"),
      alt: "Leads table with stage filters, language and source tags, owner and age for each lead",
      caption:
        "The lead pipeline. Every row here is a made up sample lead.",
      kind: "desktop",
    },
    problem: [
      "A parts yard gets the same questions all day. Do you have it? What does it cost? When can I pick it up? Many customers ask in Spanish, and the sales team is small.",
      "The goal was to answer the routine questions at once, pass the rest to a person without losing context, and keep a record of every lead from first message to invoice.",
    ],
    built: [
      {
        title: "An assistant that knows the shop's rules",
        text: "The chat runs on a small Claude model through the Claude API. It answers questions about hours, warranty, returns, payment and shipping from one set of shop facts. Parts questions go to the team, who see the whole conversation.",
      },
      {
        title: "Hours and sales from the live settings",
        text: "Opening hours, holiday closures and sale dates are rebuilt on every message from the same settings the website reads. The assistant cannot offer a discount the site does not give.",
      },
      {
        title: "Two languages in one thread",
        text: "The chat detects the customer's language. When a rep joins, messages are translated in both directions, and the rep can correct a translation.",
      },
      {
        title: "Handoff to a person",
        text: "The assistant can connect the customer with the team itself. During business hours the chat joins a shared queue where reps claim, release or transfer it. After hours the whole conversation is saved as a message for the morning.",
      },
      {
        title: "One pipeline for every lead",
        text: "Forms, chats and reservations all become leads with stages from New to Invoicing, assigned round robin across a pool the admin can edit. A chat that shows intent to buy becomes a lead even when the customer leaves.",
      },
      {
        title: "A sweep every two minutes",
        text: "A scheduled job runs about every two minutes. It escalates waiting chats by email, releases chats a rep has left idle and turns abandoned chats into leads.",
      },
      {
        title: "Alerts that respect the clock",
        text: "Browser push alerts for new chats, leads and reservations. Lead alerts are held overnight and arrive as one digest at opening.",
      },
      {
        title: "Roles and reporting",
        text: "Admins, power users and reps each see a different slice. A team performance page reports by rep, and Google Ads conversions fire on calls, WhatsApp taps, saved leads, holds and first chat messages.",
      },
    ],
    decisions: [
      {
        title: "Decide on paper first",
        text: "I wrote a design proposal with eight explicit decisions, from how to identify an anonymous visitor to when a transcript is purged. Each was locked before the build started.",
      },
      {
        title: "Stock search built, then held back",
        text: "The assistant has a tool that searches the inventory API and shows parts as cards. At launch that tool was switched off, so the assistant never says a part is in stock and passes those questions to the team. One setting turns the search on.",
      },
      {
        title: "Rules in writing, flow under test",
        text: "The assistant's instructions state what it must never do: quote a price from memory, promise a pickup for a part it has not seen, or hint at a discount the site does not list. A regression script then runs the whole flow against a staging copy, from customer to assistant to rep to lead, with 93 checks. It refuses to run anywhere else.",
      },
      {
        title: "The voice is part of the product",
        text: "The brief treats how the assistant talks as a deliverable: brief, plain, never opening two messages the same way, and Spanish that reads as Spanish. A script prints sample conversations, so a change to the instructions can be read before it ships.",
      },
      {
        title: "Formal Spanish, checked page by page",
        text: "The site addresses customers as usted. A QA pass found the informal form on one page, and the fix was applied across the site and the assistant's replies.",
      },
      {
        title: "Transcripts expire, totals stay",
        text: "A daily job saves the totals first, then deletes transcripts past the retention window. It refuses to delete if the totals did not save or the batch looks too large.",
      },
      {
        title: "Small model, known cost",
        text: "The assistant runs on a small, fast model. The design document estimated the cost per chat before the live chat code was written.",
      },
    ],
    flow: [
      {
        label: "Customer",
        detail: "Chat, form or reservation, in English or Spanish.",
      },
      {
        label: "AI assistant",
        detail:
          "Answers from the shop's rules. Passes part questions and anything it cannot answer to a person.",
      },
      {
        label: "Rep queue",
        detail: "Claim, release, transfer. Translation in both directions.",
      },
      {
        label: "Lead pipeline",
        detail: "Round robin assignment and stages from New to Invoicing.",
      },
      {
        label: "Reporting",
        detail: "Team performance, site analytics and ad conversions.",
      },
    ],
    shots: [
      {
        src: img("chat-es-phone"),
        alt: "Chat start screen in Spanish with a language choice and name, email and phone fields",
        caption: "Starting a chat in Spanish.",
        kind: "phone",
      },
      {
        src: img("site-home-es-phone"),
        alt: "Spanish home page on a phone with the chat button in the corner",
        caption: "The Spanish home page with the chat button.",
        kind: "phone",
      },
    ],
    next: [
      "Turn on stock search in chat, which is built and switched off",
      "A CRM view that ties each customer to their purchase history",
      "Click to call logging",
      "File sharing in chat for part photos",
    ],
  },
  {
    slug: "equipment-inventory-tracker",
    group: "analysis",
    client: "Operations team",
    short: "Inventory tracker and data checks",
    repoUrl: "https://github.com/jsosa10/equipment-inventory-audit",
    title: "Equipment inventory tracker with built in data checks",
    summary:
      "One master list for a lab's equipment, a dashboard that always reconciles to it, and an automatic list of every record that cannot be trusted yet.",
    role: "Analyst. I consolidated older equipment lists into one tracker, wrote the checks and built the dashboard.",
    timeline: "2026",
    status: "Rebuilt here on sample data",
    panel: "audit",
    stack: ["Google Sheets", "Excel", "Python", "pandas", "openpyxl"],
    sampleNote:
      "This page shows a rebuild on sample data. Every item, brand, serial number and date is invented. No real equipment or organization appears.",
    cover: {
      src: shot("equipment", "tracker-dashboard"),
      alt: "Dashboard with six headline counts, tables by status, site and category, a table of flags by rule and two bar charts",
      caption:
        "The dashboard tab of the sample workbook. Each table ends in a total that equals the master list, and both charts read from those tables.",
      kind: "desktop",
    },
    problem: [
      "An operations team kept its equipment in several lists that had grown apart. Columns differed from list to list, the same item could appear twice, and nobody could say with confidence how many units existed or where they were.",
      "The team needed one list it could trust, a quick way to find any item, and a clear view of which records still needed someone to walk over and check.",
    ],
    built: [
      {
        title: "One row per asset",
        text: "A single master list with a permanent ID for every asset. Items are moved, repaired or retired by editing their row. Rows are never deleted or renumbered.",
      },
      {
        title: "Approved lists behind every dropdown",
        text: "Category, status, site, location and owner are picked from lists kept on one tab. Adding a value there updates every dropdown.",
      },
      {
        title: "A review list that builds itself",
        text: "Seven rules flag records with no serial number, a serial shared by two rows, an unverified status, a missing item, no site, no location, or a value typed outside the lists.",
      },
      {
        title: "A dashboard that reconciles",
        text: "Line items and units by status, site and category. Each table carries two extra rows, off the lists and blank, so every total equals the master list.",
      },
      {
        title: "Verification with a date",
        text: "Each physical check records who verified the item and when. The dashboard shows the share verified in the last 90 days at each site.",
      },
      {
        title: "No scripts to maintain",
        text: "The tracker runs on formulas that work in Google Sheets and Excel, so the team can keep it going without a developer.",
      },
    ],
    decisions: [
      {
        title: "Separate what is unknown from what is gone",
        text: "Unverified and Missing are different statuses. One means nobody has checked. The other means someone looked and it was not there. Merging them hides the real loss.",
      },
      {
        title: "Flags are computed, never typed",
        text: "Nobody can mark a record as fine. Only fixing the data removes it from the review list, so the list stays honest.",
      },
      {
        title: "Warn, do not block",
        text: "A value outside the lists is accepted and then reported. Blocking entry pushes people back to private notes, and the problem drops out of sight.",
      },
      {
        title: "Two versions of the rules that must agree",
        text: "For this rebuild I wrote the rules twice, as spreadsheet formulas and in Python. A check script recalculates the workbook and fails if any count or flag differs.",
      },
    ],
    flow: [
      { label: "Older lists", detail: "Several trackers with different columns." },
      {
        label: "Master list",
        detail: "One row per asset, permanent IDs, dropdown lists.",
      },
      { label: "Rules", detail: "Seven checks run on every row." },
      { label: "Review list", detail: "Records to fix, built automatically." },
      { label: "Dashboard", detail: "Counts that reconcile to the master list." },
    ],
    charts: [
      {
        kind: "bars",
        title: "Records flagged, by rule",
        caption: `${audit.needs_review} of ${audit.line_items} sample records break at least one rule. A record can break more than one.`,
        unit: "records",
        rows: [...audit.flags]
          .sort((a, b) => b.records - a.records)
          .map((f) => ({ name: f.name, value: f.records })),
      },
      {
        kind: "meters",
        title: "Verified in the last 90 days, by site",
        caption: `${audit.never_verified} sample records have never been verified, and ${audit.verified_stale} were last checked more than 90 days ago.`,
        unit: "records",
        rows: audit.verified_by_site.map((s) => ({
          name: s.name,
          value: s.verified,
          total: s.items,
        })),
      },
      {
        kind: "bars",
        title: "Line items by status",
        caption:
          "The status list keeps unknown, missing and retired apart, so each one can be counted.",
        unit: "line items",
        rows: audit.by_status
          .filter((s) => s.items > 0)
          .sort((a, b) => b.items - a.items)
          .map((s) => ({ name: s.name, value: s.items })),
      },
    ],
    shots: [
      {
        src: shot("equipment", "tracker-needs-review"),
        alt: "Table of flagged records with asset ID, item, serial number, status, site, location and the rules each record breaks",
        caption:
          "The review tab. It lists every flagged record with the rules it breaks, and empties itself as rows are fixed.",
        kind: "desktop",
      },
      {
        src: shot("equipment", "tracker-inventory"),
        alt: "Master inventory list with one row per asset and an automatic review flags column",
        caption:
          "The master list, the only tab people edit. The last column is filled in by the rules.",
        kind: "desktop",
      },
    ],
    next: [
      "A scheduled export, so the audit can run on a timer",
      "A history of status changes for each asset",
      "Printed labels that carry the asset ID as a scannable code",
    ],
  },
  {
    slug: "booking-and-leads-for-hvac-contractor",
    group: "build",
    client: "Jr's Heating & Air",
    short: "Online booking with a built in calendar",
    liveUrl: "https://jrsheatingandair.com",
    liveLabel: "jrsheatingandair.com",
    title: "Website with a built in booking calendar for a heating and air contractor",
    summary:
      "A marketing site with a Cal.com calendar built into the booking page. A homeowner picks a service and a time without leaving the site, and every contact form inquiry is saved before anyone is emailed.",
    role: "Sole developer. I scoped the work with the owner, wrote the brief for each feature, reviewed and tested every change, and ran each launch.",
    timeline: "July to November 2026",
    status: "Live",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Cal.com",
      "Supabase",
      "Resend",
      "Playwright",
      "Claude API",
      "Vercel",
    ],
    cover: {
      src: shot("jrs", "jrs-home"),
      alt: "Home page of the Jr's Heating and Air website with a call button, a request service button and a book button",
      caption: "The home page. Calling, messaging and booking are each one tap away.",
      kind: "desktop",
    },
    problem: [
      "A heating and air contractor in Gilroy needed a website that does two jobs: explain the services clearly, and turn a visit into a call, a message or an appointment request.",
      "Booking had to happen on the site itself and look like part of it, with the phone number in reach whenever the calendar was slow.",
      "It is a service area business with no storefront, so the site gives a city and no street address.",
    ],
    built: [
      {
        title: "Booking in three steps",
        text: "Choose a service, pick a time, and the team confirms by phone or email. Each service has its own calendar in Cal.com, and that calendar appears inside the page once a service is chosen.",
      },
      {
        title: "A calendar that matches the site",
        text: "The calendar reads the site's colors when it loads. On phones it leaves out the event details the page already states, which puts the calendar about 450 pixels closer to the top.",
      },
      {
        title: "Links that open on the right service",
        text: "A link can open the page with Repair already chosen. The choice lives in the page address, so a refresh keeps it and the team can text a customer a direct link.",
      },
      {
        title: "A fallback when the calendar is slow",
        text: "If the calendar has not appeared 15 seconds after it comes on screen, the page offers a call button and a link to the same booking page on Cal.com. A failed load shows that message at once.",
      },
      {
        title: "Leads saved first",
        text: "The contact form writes each inquiry to a database before any email goes out. A failed notification never loses a lead.",
      },
      {
        title: "One file of business facts",
        text: "Name, phone, hours, services and booking settings live in one file that the pages, the footer and the search engine data all read. It holds a city and no street address.",
      },
      {
        title: "An AI assistant behind a switch",
        text: "A chat assistant that answers service questions and takes a callback request is built in. One setting turns it on, and every mention of chat on the site follows that setting.",
      },
      {
        title: "A gallery of real jobs",
        text: "The company's own job photos, resized and compressed for the web and grouped as residential, commercial and ductwork.",
      },
    ],
    decisions: [
      {
        title: "A calendar that never finished loading",
        text: "In Chrome the calendar sometimes stayed blank after a visitor switched services. The browser was pausing the hidden frame that holds it. The calendar now loads underneath a placeholder of the same size and cannot be clicked until it is ready. It stalled in 4 of 4 test runs before the fix and in 0 of 96 automated service switches after it, on desktop Chrome, Android Chrome and iPhone WebKit.",
      },
      {
        title: "A warning that fired too early",
        text: "A direct link opens with the calendar below the first screen, and Chrome holds it back until the visitor scrolls down. The 15 second warning used to start counting at page load, so someone reading the top of the page could be told the calendar was slow when nothing was wrong. The timer now starts when the calendar comes on screen.",
      },
      {
        title: "Speed weighed against a tracking cookie",
        text: "Loading the calendar script before a visitor chose a service made the calendar appear about 15 percent sooner on a slow phone connection. It also set a third party cookie for everyone who opened the page and dropped the Lighthouse best practices score from 100 to 77. The page opens the connection early and loads the script only after a service is picked.",
      },
      {
        title: "No jump when the calendar arrives",
        text: "The placeholder is sized to match the calendar at each screen width. Content below it moved 2 pixels or less at twelve widths from 320 to 1440 pixels.",
      },
      {
        title: "A soft launch, then one setting",
        text: "The booking page went up unlisted first. It worked by direct link, stayed out of search results and had no button in the header. A month later a one line change turned on the header button, the sitemap entry and the search listing together. The same 477 automated checks passed on the build before the change merged and on the live site after it. Lighthouse scored the live booking page 96 to 98 on phones and 100 on desktop.",
      },
      {
        title: "A header measured at every width",
        text: "The new Book button had to fit a header that was already full. Before launch the header was checked on every page at every pixel width from 320 to 1300 for overlap, wrapping and sideways scroll. All 9,762 checks came back clean.",
      },
      {
        title: "A security upgrade that changed nothing else",
        text: "The day after launch, a framework update closed seven published security advisories. Every page's code was identical before and after apart from file hashes, 47 of 48 screenshots matched pixel for pixel, and the one that differed was traced to capture noise.",
      },
      {
        title: "Tested without booking anything",
        text: "Tests stop at the list of available days and never submit anything, so a test could not put a fake appointment on the client's real calendar. The suite grew from 61 checks at first build to 477 by launch.",
      },
      {
        title: "Booking is a request, not a promise",
        text: "The page says the team will confirm the time or reach out to arrange another. That matches how a small crew schedules its week.",
      },
    ],
    flow: [
      { label: "Visitor", detail: "Arrives from search, social media or a link the team sent." },
      {
        label: "Booking page",
        detail: "Picks a service. The choice is kept in the page address.",
      },
      {
        label: "Calendar",
        detail: "The Cal.com calendar for that service loads inside the page in the site's colors.",
      },
      {
        label: "Appointment request",
        detail: "Cal.com records the request and the team confirms by phone or email.",
      },
      {
        label: "Contact form",
        detail: "The other path in. Each message is saved to the database before any email goes out.",
      },
    ],
    shots: [
      {
        src: shot("jrs", "jrs-book"),
        alt: "Booking page showing three steps and three service cards: maintenance, installation and repair",
        caption: "Step one of booking: choose a service.",
        kind: "desktop",
      },
      {
        src: shot("jrs", "jrs-calendar"),
        alt: "Booking calendar with available days and times for a repair appointment",
        caption:
          "Step two: pick a time. The calendar takes the site's colors and loads only after a service is chosen.",
        kind: "desktop",
      },
      {
        src: shot("jrs", "jrs-calendar-fallback"),
        alt: "Booking page with Repair selected and a message over the calendar placeholder offering a call button and a link to the booking page",
        caption:
          "When the calendar is slow, the page says so and offers a call button and a direct booking link. The placeholder underneath holds the calendar's space.",
        kind: "desktop",
      },
      {
        src: shot("jrs", "jrs-contact"),
        alt: "Contact form with name, phone, email, message and preferred callback window, beside phone and hours",
        caption: "The contact form, with an optional callback window.",
        kind: "desktop",
      },
      {
        src: shot("jrs", "jrs-book-phone"),
        alt: "Service cards on the booking page on a phone",
        caption: "Booking on a phone.",
        kind: "phone",
      },
      {
        src: shot("jrs", "jrs-calendar-phone"),
        alt: "Repair calendar on a phone showing available days and four open times for the chosen day",
        caption: "The calendar on a phone, with open times for the chosen day.",
        kind: "phone",
      },
    ],
  },
  {
    slug: "website-for-painting-contractor",
    group: "build",
    client: "Four Seasons Painting",
    short: "Marketing site and photo gallery",
    liveUrl: "https://fourseasonspaintinginc.com",
    liveLabel: "fourseasonspaintinginc.com",
    title: "Marketing site for a painting contractor, built from a reusable template",
    summary:
      "A site for a San Jose painting company, rebranded from a template I built for an earlier client, with a photo process that removes location data from every image.",
    role: "Sole developer. I set up the brand, the photo process and the quote request flow, and tested it end to end before launch.",
    timeline: "August 2026",
    status: "Live",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Resend",
      "sharp",
      "Playwright",
      "Vercel",
    ],
    cover: {
      src: shot("four-seasons", "fsp-home"),
      alt: "Home page of the Four Seasons Painting website with a call button and a free quote button over a photo of a repainted house",
      caption: "The home page, with a quote request one tap away.",
      kind: "desktop",
    },
    problem: [
      "A painting contractor in San Jose needed a site that shows finished work and makes it easy to ask for a quote.",
      "The photos show customers' homes, so privacy shaped the build from the start.",
    ],
    built: [
      {
        title: "A reusable template",
        text: "The site started from the one I built for a heating and air company. Business facts, colors and fonts sit apart from the layout, so the rebrand was one focused pass.",
      },
      {
        title: "A photo process with privacy checks",
        text: "A script rotates, resizes and compresses each job photo. A second script confirms that no location or camera data is left in any file.",
      },
      {
        title: "A gallery with filters",
        text: "Photos are grouped as exterior, interior, cabinets and decks, with a count on each filter. A category with no photos stays hidden.",
      },
      {
        title: "Quote requests",
        text: "The contact form saves each request to a database and emails the owner. If email is not set up, the request is still saved.",
      },
      {
        title: "A palette taken from the logo",
        text: "Colors were sampled from the four paint splats in the logo, then adjusted until text met contrast standards.",
      },
      {
        title: "Search data without an address",
        text: "The data that search engines read lists the cities served. It carries no street address, ZIP code or map pin.",
      },
    ],
    decisions: [
      {
        title: "Privacy before polish",
        text: "Two photos were cut because a house number could be read in them. Other angles of the same house were checked at full size before they shipped.",
      },
      {
        title: "Say only what is confirmed",
        text: "The template promised a response time and showed a rating. Those were another company's facts, so they came out and were not replaced with guesses.",
      },
      {
        title: "Audit the rebrand",
        text: "Before launch, a search of the whole project looked for every trace of the earlier client: names, phone numbers, city and services.",
      },
      {
        title: "Test the full path",
        text: "A real browser filled in the form. A script then confirmed the saved record, and the notification step logged no errors.",
      },
    ],
    flow: [
      { label: "Job photos", detail: "From the company's own jobs." },
      {
        label: "Photo script",
        detail: "Resize, compress and strip location data.",
      },
      { label: "Website", detail: "Services, gallery and contact pages." },
      { label: "Quote form", detail: "Request saved with a callback window." },
      { label: "Owner", detail: "Email notification, then a call back." },
    ],
    shots: [
      {
        src: shot("four-seasons", "fsp-gallery"),
        alt: "Gallery page with category filters and photos of repainted house exteriors",
        caption: "The gallery. Each filter shows how many photos it holds.",
        kind: "desktop",
      },
      {
        src: shot("four-seasons", "fsp-contact"),
        alt: "Quote request form with sample placeholder text beside phone, email and hours",
        caption:
          "The quote request form. The placeholder name and number are examples built into the form.",
        kind: "desktop",
      },
      {
        src: shot("four-seasons", "fsp-home-phone"),
        alt: "Four Seasons Painting home page on a phone",
        caption: "The home page on a phone.",
        kind: "phone",
      },
      {
        src: shot("four-seasons", "fsp-gallery-phone"),
        alt: "Gallery photos in two columns on a phone",
        caption: "The gallery on a phone.",
        kind: "phone",
      },
    ],
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);
