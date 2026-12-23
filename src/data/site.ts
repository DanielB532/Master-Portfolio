// Site-wide details. Edit these in one place.
export const site = {
  firstName: 'Daniel',
  lastName: 'Boadu',
  title: 'Email, CRM & AI',
  // Homepage headline: `lead` in black, `accent` in red
  headline: { lead: 'Email and CRM marketer who builds', accent: 'AI tools' },
  focus: 'Email, CRM, automation & AI',
  aka: 'aka \u2018Fed-Ex\u2019, because I always deliver',
  role: 'Email Marketing Co-ordinator',
  company: 'Hyve Group',
  location: 'London, UK',
  // Matches the opening of Daniel's LinkedIn About section
  intro:
    'When it comes to email marketing, CRM and AI, I\u2019m your guy. I build AI tools that make campaigns faster, cleaner and easier to run. I have 5+ years in email marketing, CRM and copywriting across 20+ B2B and B2C brands in the UK and US, and I\u2019ve used generative AI every day since ChatGPT launched in 2022. At Hyve Group I run email from start to finish for the Shoptalk and Groceryshop events, and I design, build and test AI agents and workflows for my team.',
  stats: [
    { value: '5+', label: 'years in email marketing' },
    { value: '20+', label: 'B2B and B2C brands' },
    { value: '70\u2013120', label: 'hours a year saved by my AI reporting' },
  ],
  email: 'danielboadu03@gmail.com',
  // Shown in the scrolling "worked with" strip
  brands: ['Shoptalk', 'Groceryshop', 'Fintech Meetup', 'Marie Claire', 'Ideal Home', 'OANDA', 'SCN', 'AV Technology', 'Sound & Video Contractor', 'Best of Show at NAMM', 'Layton Media', 'Vanquish Holdings'],
  linkedin: 'https://www.linkedin.com/in/daniel-boadu-5394a0218/',
  // Put your CV at public/cv.pdf and set this to '/cv.pdf' to show the download button
  cv: '',
  tools: [
    { group: 'Email & CRM', items: ['HubSpot', 'Marketo', 'ActiveCampaign', 'Mailchimp', 'GoHighLevel', 'Kajabi', 'AWeber', 'Swoogo'] },
    { group: 'Data & prospecting', items: ['Apollo', 'Zymplify'] },
    { group: 'Project management', items: ['Monday.com', 'Trello'] },
    { group: 'AI', items: ['ChatGPT', 'Claude', 'Claude Code'] },
  ],
};

// What a recruiter should take away. Each skill points to evidence.
export const skills = [
  {
    name: 'Journey & sequence design',
    short: 'Multi-step journeys where every send has one job.', // homepage
    text: 'Multi-touch email journeys where each send has one job, built around where the reader is in their decision.',
    proof: { label: 'Shoptalk 3-email journey', href: '/work/stf26-cold-outbound/' },
  },
  {
    name: 'AI agents & automation',
    short: 'Agents that take repetitive work out of campaigns.', // homepage
    text: 'Designing, building and testing AI agents that remove repetitive campaign work, from link tagging to reporting.',
    proof: { label: 'AI agents', href: '/agents/' },
  },
  {
    name: 'Copywriting',
    short: 'Plain, persuasive copy for B2B and B2C brands.', // homepage
    text: 'Plain, persuasive copy for B2B and B2C audiences, written agency-side, freelance and in-house for 20+ brands.',
    proof: { label: 'Future awards emails', href: '/work/future-awards/#samples' },
  },
  {
    name: 'Performance analysis',
    short: 'Judging engagement on quality, not just volume.', // homepage
    text: 'Reading CTR, click-to-open, heat maps and unsubscribes together to judge the quality of engagement, not just the volume.',
    proof: { label: 'Heat map check', href: '/work/stf26-cold-outbound/#results' },
  },
  {
    name: 'Bespoke list building',
    short: 'Audiences built around who people are.', // homepage
    text: 'Building hyper-personalised, bespoke and launch lists for campaigns, so each audience is built around who they are and gets messaging that fits.',
    proof: { label: 'New in my role at Hyve', href: '' },
  },
];

// AI tools and workflows. status: shown as a pill.
export const aiBuilds: {
  name: string; where: string; status: string; built: string; problem: string; solution: string;
  link?: { label: string; href: string };
  short: string;
  caseStudy?: string; // where the card's title and case study link go
  image?: { src: string; alt: string };
}[] = [
  {
    name: 'UTM Tagger',
    short: 'Tags and checks campaign links, ready for HubSpot. An hour down to 5–10 minutes.', // homepage
    caseStudy: '/agents/#utm-tagger',
    where: 'Hyve Group',
    status: 'In use',
    built: 'Custom GPT (ChatGPT)',
    problem: 'Every campaign link needs consistent UTM tags before it goes into HubSpot, and doing it by hand invites typos that break reporting.',
    solution: 'An assistant that creates, validates and formats UTM-tagged links for Hyve email campaigns, ready to paste straight into HubSpot.',
    link: { label: 'Watch the demo on LinkedIn', href: 'https://lnkd.in/p/e6pUZh2U' },
  },
  {
    name: 'Weekly Reporting Agent',
    short: 'Turns HubSpot data into a leadership report. 2–3 hours down to 20–30 minutes.', // homepage
    caseStudy: '/agents/#weekly-reporting-agent',
    where: 'Hyve Group',
    status: 'In use',
    built: 'Custom GPT (ChatGPT)',
    link: { label: 'See the post on LinkedIn', href: 'https://lnkd.in/p/emzUN4Rp' },
    problem: 'Weekly email reports go to senior leadership, but turning HubSpot stats into a clear report took 2 to 3 hours every week.',
    solution: 'An agent that turns HubSpot screenshots or PDFs into a manager-ready PowerPoint with key metrics, benchmark flags and recommendations, and supports or challenges my own observations. It cut the weekly report from 2 to 3 hours to 20 to 30 minutes.',
    image: { src: '/ai/weekly-reporting-agent.webp', alt: 'How the Weekly Reporting Agent works: setup, input, analysis, findings, recommendations and the finished PowerPoint report' },
  },
  {
    name: 'E-blast Reporting Workflow',
    short: 'Turns HubSpot exports into a one-page client report. Up to an hour down to 5–10 minutes.', // homepage
    caseStudy: '/agents/#eblast-reporting',
    where: 'Hyve Group',
    status: 'In use',
    built: 'AI-assisted workflow',
    problem: 'Every client e-blast report was a PowerPoint built by hand, which could take up to an hour.',
    solution: 'Turns HubSpot performance exports into a one-page client report showing delivery, opens and clicks. It cut each report from up to an hour to 5 to 10 minutes, including review.',
  },
  {
    name: 'Fintech Meetup email enhancer',
    short: 'Strengthens drafted emails with the right event facts and proof points.', // homepage
    caseStudy: '/agents/#knowledge-bases',
    where: 'Hyve Group',
    status: 'Previously used',
    built: 'Custom GPT (ChatGPT)',
    problem: 'Event emails need accurate, specific details, and checking every draft against the event information is slow.',
    solution: 'A GPT loaded with all of Fintech Meetup\u2019s event details that takes a drafted email and strengthens it with the right facts, angles and proof points.',
  },
  {
    name: 'B2B outreach agent',
    short: 'Finds target businesses and drafts personalised emails for me to check.', // homepage
    caseStudy: '/agents/#b2b-outreach-agent',
    where: 'Side business',
    status: 'In use',
    built: 'Claude, spreadsheets',
    problem: 'Cold outreach to small businesses is slow when every email has to be researched and written from scratch.',
    solution: 'A workflow that finds target businesses, pulls contact details from their websites and drafts a personalised email for each one into a sheet. I check them before anything is sent, and again afterwards.',
  },
  {
    name: 'HTML email troubleshooting',
    short: 'Used AI to find what was breaking two emails, then fixed the code myself.', // homepage
    caseStudy: '/work/html-email-fixes/',
    where: 'Hyve Group',
    status: 'Done',
    built: 'AI-assisted debugging',
    problem: 'Sponsor-supplied HTML broke two Groceryshop emails, one on mobile and one spilling off the page, days before send.',
    solution: 'Used AI to find what was breaking each layout, fixed the code myself and re-tested, then caught a copy error in the same QA pass.',
  },
  {
    name: 'This website',
    short: 'Designed, built and deployed with Claude Code.', // homepage
    caseStudy: '/agents/#ai-coding',
    where: 'Personal',
    status: 'Live',
    built: 'Claude Code, Astro, GitHub, Vercel',
    problem: 'I wanted a portfolio I could keep adding to without rebuilding it each time.',
    solution: 'Designed, built and deployed with Claude Code. Each case study is a single content file, and every change goes live automatically.',
  },
];

// Career history, newest first. highlights and link are optional.
export const experience: {
  company: string; role: string; type: string; period: string; text: string;
  highlights?: string[]; tools?: string[]; link?: { label: string; href: string }[];
}[] = [
  {
    company: 'Hyve Group',
    role: 'Email Marketing Co-ordinator',
    type: 'Full-time · Hybrid',
    period: 'Mar 2026 – Present',
    text: 'I own the email execution process across global event brands including Shoptalk and Groceryshop, running full campaigns from brief to send. I use AI throughout to streamline the workflow and speed up delivery, and I\u2019m expanding into sequencing, segmentation and list building.',
    link: [{ label: 'Shoptalk case study', href: '/work/stf26-cold-outbound/' }],
  },
  {
    company: 'Future plc (Awards & Events)',
    role: 'Email Marketing Executive',
    type: 'Full-time · Remote',
    period: 'Nov 2025 – Jan 2026',
    text: 'Performance copy and campaign execution across 20+ UK and US B2B and B2C brands, including Marie Claire, Ideal Home, SCN, AV Technology and Sound & Video Contractor.',
    highlights: [
      'Increased open rates by 10–15% through stronger hooks and clearer value framing in each brand\u2019s voice.',
      'Improved conversions and entries by 10% through segmentation and personalisation by audience and intent.',
      'Supported a 20% revenue increase on the NAMM project by building prospect lists in Apollo and shaping outreach.',
      'Led copy and planning for the Best of Show Awards at NAMM, with the full journey built before launch.',
    ],
    tools: ['Swoogo', 'Apollo', 'Trello', 'Marketo'],
    link: [{ label: 'Future awards case study', href: '/work/future-awards/' }],
  },
  {
    company: 'OANDA',
    role: 'Senior Copywriter',
    type: 'Full-time · Remote',
    period: 'Nov 2023 – Feb 2024',
    text: 'Copy for a global trading brand, turning complex, heavily regulated financial offers into clear, persuasive landing pages and emails.',
    highlights: [
      'Wrote welcome bonus landing pages for OANDA\u2019s affiliate partners, explaining a tiered offer of up to $10,000 in three simple steps.',
      'Wrote landing page copy for the OANDA x New York Red Bulls partnership.',
      'Wrote follow-up emails for webinar attendees, including a $300 new account bonus offer, alongside A/B tested email content.',
    ],
  },
  {
    company: 'Social Revelation Marketing',
    role: 'Email Marketing Manager & Copywriter',
    type: 'Contract · Remote',
    period: 'Nov 2022 – Present',
    text: 'Lifecycle and campaign messaging across multiple offers and segments, including the Instant Credibility Engine, plus the social copy that feeds the email channel.',
    highlights: [
      'Lifted open rates by 15% and click-through by 12% by reworking subject lines, preview text and body flow.',
      'Increased lead magnet sign-ups by 20% with stronger hooks, value framing and calls to action.',
      'Built an automated welcome sequence in Kajabi that improved retention by 10% and cut inactive contacts by 8%.',
      'Raised primary inbox placement by 25% by improving engagement signals and list quality.',
      'Contributed to 10% revenue growth by balancing value-led sequences with offer-led pushes.',
      'Wrote the agency\u2019s own Instagram content, turning stats and short stories into posts that drove followers to the link in bio.',
    ],
    tools: ['Kajabi', 'AWeber', 'GoHighLevel'],
  },
  {
    company: 'Layton Media / Vanquish Holdings',
    role: 'Copywriter & Email Marketer',
    type: 'Remote',
    period: 'May 2022 – May 2023',
    text: 'Launch, retention and automated customer journeys for online course brands, from nurture and countdown sequences to abandoned cart, onboarding and win-back.',
    highlights: [
      'Generated $30,000 in two months from a course launch through offer framing, urgency and objection handling.',
      'Wrote the pre-sale sequence for a $1,000 course that sold out in two days.',
      'Used RFM segmentation for high-value and lapsed audiences, reducing bounce rates by 10%.',
    ],
    tools: ['ActiveCampaign'],
    link: [
      { label: 'Layton Media case study', href: '/work/layton-media-launch/' },
      { label: 'Vanquish case study', href: '/work/vanquish-presale/' },
    ],
  },
  {
    company: 'Freelance',
    role: 'Email Marketing Manager & Copywriter',
    type: 'Freelance · Remote',
    period: 'Jun 2020 – Nov 2025',
    text: 'Email marketing and copywriting for B2B and B2C clients in the UK and US, across e-commerce, course providers, fitness, finance and events.',
  },
];

// From the CV. Shown as tags under the skills section.
export const coreSkills = [
  'Campaign execution & scheduling', 'Lifecycle & nurture journeys', 'Segmentation & targeting', 'Bespoke & launch list building',
  'Personalisation', 'QA (links, tracking, tokens, dynamic content, devices)', 'List hygiene & deliverability',
  'Performance reporting', 'A/B testing', 'Tone of voice', 'Conversion copywriting',
  'Social-to-email funnels', 'Stakeholder coordination',
];

export const education = { name: 'BTEC Extended Diploma in Business', result: 'D*D*D*' };

export const recommendation = {
  quote:
    'Daniel is great at what he does. Right from the start he took on board what I needed, the message I wanted to portray and the style, and he delivered on all fronts. He would also think outside of the box, creating emails which would help engage and convert others on my mailing list. Highly recommended.',
  name: 'Ryan John-Baptiste',
  context: 'Client, health and fitness coach · LinkedIn recommendation',
};
