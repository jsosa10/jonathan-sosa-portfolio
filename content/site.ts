// Everything a visitor reads about you lives in this folder.
// Edit the text here; the pages pick it up automatically.

export const site = {
  name: "Jonathan Sosa",
  role: "Data analyst and analytics engineer",
  location: "San Jose, California",
  // The small line above the headline on the home page.
  kicker: "Data analysis, AI assistants and websites, from San Jose, California",

  // Used for link previews. Domain bought December 6, 2026.
  url: "https://jonathansosa.dev",

  headline: "Data analyst who builds the systems behind the numbers.",
  intro: [
    "I turn business data into answers people can act on, and I build the tools that keep those answers current.",
    "The work here runs from sales and customer analysis to live inventory systems and websites that bring in leads. I have done it for teams at CDW, Dolby and AMI Group, and for independent businesses across California, in English and Spanish.",
  ],

  // The band of screenshots under the headline.
  reelTitle: "Selected work",
  reelHint: "Five projects. Scroll sideways to see them all.",

  email: "j.sosa1010@outlook.com",
  links: {
    linkedin: "https://www.linkedin.com/in/jonathan-sosa10",
    // Set to "" to hide the GitHub link.
    github: "https://github.com/jsosa10",
  },

  // Put Jonathan_Sosa_Resume.pdf in the public folder, then set this to
  // "/Jonathan_Sosa_Resume.pdf" and a Resume button appears.
  resumeUrl: "",

  contactLine: "Have a data problem or a project in mind? Send me a note.",

  // The short "How I build" section. Set showBuildNote to false to hide it.
  showBuildNote: true,
  buildNote: [
    "I build with AI coding tools, mainly Claude Code. I define the metrics, write the specs, choose the data model and the tradeoffs, review what gets written and test it against real data.",
    "The case studies on this site describe those decisions. I own what ships.",
  ],

  sampleDataNote:
    "Screenshots of internal tools use fictional sample data. No client figures or customer details appear on this site.",

  // Short lines that open each section of the home page.
  analysisIntro:
    "Each page covers the problem, what I built and the decisions behind it. Where the real figures belong to a client or an employer, the page is rebuilt on sample data and says so.",
  clientIntro:
    "Three businesses, each with a live site. I plan the build with the owner, write the specification, test it and ship it.",
  about: [
    "I have worked as an analyst since 2020: healthcare billing at AMI Group, pricing and marketing data at CDW, and sensor data from field tests at Dolby.",
    "Since 2023 I have also taken on projects for small businesses, where the job usually covers the whole path from the database to the page a customer sees.",
  ],
};

export type Site = typeof site;
