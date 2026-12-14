// Earlier analysis work, education and skills. Taken from your resume.
// Check docs/CLAIMS.md for the lines that need your confirmation.

// Short project stories from past roles. Text only: the data belongs to
// those employers, so there are no screenshots.
export const earlierWork = [
  {
    title: "Rebate forecasting for supplier agreements",
    where: "CDW",
    years: "2022 to 2023",
    text: "Forecasting models and scenario analysis in Excel for rebate strategies worth more than $5M a year. Pricing and finance teams used them to weigh supplier agreements.",
  },
  {
    title: "Billing discrepancies in healthcare claims",
    where: "AMI Group",
    years: "2020 to 2021",
    text: "Statistical analysis of medical billing data covering more than 10,000 providers and patients. The discrepancies it surfaced contributed to $500K in recovered revenue.",
  },
  {
    title: "Sensor data audits across field test sites",
    where: "Dolby",
    years: "2024 to 2026",
    text: "Recurring audits in Python and SQL of environmental and vehicle sensor data, tracing anomalies and sync failures back to their cause. Weekly reports tracked pilot progress.",
  },
  {
    title: "Accounting migration with zero data loss",
    where: "Negocios Latinos Group",
    years: "2023 to 2025",
    text: "Moved accounting records from FreshBooks and Expensify to QuickBooks and validated more than 600 invoices. Power Query pipelines then cut month end reporting time by 40%.",
  },
  {
    title: "Campaign dashboards in Power BI",
    where: "CDW",
    years: "2021 to 2022",
    text: "Dashboards for campaign results, customer engagement and revenue trends, fed by pipelines that combined several sources and audited weekly.",
  },
];

// Shown as plain rows under Education on the home page, in this order.
// `url` is optional. Add a link to the credential or to a PDF in the public
// folder and the row will show a "View the credential" link.
export const education = [
  {
    title: "Data Science and Data Analytics Certificate",
    school: "UCSC Silicon Valley Extension, Santa Clara, California",
    date: "Completed March 2025",
    url: "",
  },
  {
    title: "Bachelor of Science in Information Technology",
    school: "Elmhurst University, Elmhurst, Illinois",
    date: "2016",
    url: "",
  },
];

export const skills = [
  {
    group: "Analysis",
    items: ["SQL", "Python", "R", "Advanced Excel", "Power Query"],
  },
  { group: "BI tools", items: ["Tableau", "Power BI", "Looker"] },
  {
    group: "Data platforms",
    items: [
      "SQL Server",
      "Postgres",
      "BigQuery",
      "Snowflake",
      "Databricks",
      "AWS SageMaker",
      "Jupyter",
    ],
  },
  {
    group: "Building",
    items: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "REST APIs",
      "Playwright",
      "GitHub Actions",
      "Vercel",
    ],
  },
  { group: "Languages", items: ["English", "Spanish"] },
];
