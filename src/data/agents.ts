// Content for /agents. Only facts Daniel has supplied; leave a field out rather than guess.

export const agentsPage = {
  title: 'AI agents',
  metaTitle: 'AI Agents & LLM Workflows | Daniel Boadu',
  description:
    'Case studies of the AI agents and LLM workflows Daniel Boadu designs, builds and tests: the problem, how each agent works, how it was tested and the result.',
  intro: [
    'I design, build and test AI agents and LLM workflows that teams use every week. I\u2019ve used generative AI daily since ChatGPT launched in late 2022.',
    'Each case study below covers the problem, how the agent works, how I tested it, and the result.',
  ],
  // Headline numbers, all taken from the case studies below
  stats: [
    { value: '20\u201330 min', label: 'weekly report, down from 2\u20133 hours' },
    { value: '5\u201310 min', label: 'UTM tagging per batch, down from an hour' },
    { value: '5/5', label: 'hardest edge cases passed' },
    { value: '0', label: 'corrections across hundreds of sends' },
  ],
};

export type AgentCase = {
  id: string;
  name: string;
  context?: string;         // where it was built (only if stated)
  status?: string;
  built?: string;
  problem?: string;
  how?: string[];
  tested?: string[];
  result?: string[];
  list?: string[];          // for entries that are a set of builds rather than one agent
  links?: { label: string; href: string }[];
  image?: { src: string; alt: string };
};

export const agentCases: AgentCase[] = [
  {
    id: 'weekly-reporting-agent',
    name: 'Weekly Reporting Agent',
    context: 'Hyve Group',
    status: 'Used every week',
    built: 'Custom GPT (ChatGPT)',
    problem: 'Weekly email performance reporting for senior leadership took 2\u20133 hours by hand.',
    how: [
      'Takes raw HubSpot email stats, as screenshots or PDFs, and turns them into a manager-ready PowerPoint performance report.',
      'The report covers key metrics, benchmark flags and recommendations.',
      'It also supports or challenges my own observations.',
    ],
    tested: [
      'Audited 13 recent campaigns, including a full week of sends, comparing every campaign figure with HubSpot: 104 out of 104 matched, with none invented.',
      'All 19 benchmark flags were correct against the thresholds set in the reports.',
      'Output is also checked against the source HubSpot figures before sharing.',
    ],
    result: [
      '2\u20133 hours down to 20\u201330 minutes, roughly 70\u2013120 hours saved a year.',
      'Helped us maintain our email performance standards by flagging bounce rates whenever they went outside them.',
      'Those flags showed us what to go back and fix. The changes we made brought bounce rates down, so more people received our emails.',
      'Used every week.',
    ],
    links: [
      { label: 'See the full project', href: '/agents/marketing-intelligence-agent/' },
      { label: 'See the post on LinkedIn', href: 'https://lnkd.in/p/emzUN4Rp' },
    ],
    image: {
      src: '/ai/weekly-reporting-agent.webp',
      alt: 'How the Weekly Reporting Agent works: setup, input, analysis, findings, recommendations and the finished PowerPoint report, with figures blurred',
    },
  },
  {
    id: 'eblast-reporting',
    name: 'E-blast Reporting Workflow',
    context: 'Hyve Group',
    built: 'AI-assisted workflow',
    problem: 'Every client e-blast report was a PowerPoint built by hand, which could take up to an hour.',
    how: [
      'Turns HubSpot performance exports into a one-page client report: how many emails arrived, how many people engaged and how often they clicked.',
      'Keeps unique recipients separate from total activity, and labels bot filtering.',
      'Works out combined rates from the underlying counts instead of averaging percentages.',
      'Uses the same format for a single send or several audiences.',
      'Includes the original HubSpot screenshot, so I can check every figure before the report goes out.',
    ],
    tested: [
      'Compared a sample of seven reports, covering 15 sends, with the original HubSpot exports: 281 of 283 figures were correct (99.3%).',
      'The check found two errors: a delivery gap labelled as bounces, and an overstated open count. Neither report went to a client. When I spot a mismatch, the report gets redone.',
    ],
    result: [
      'Up to an hour down to 5\u201310 minutes per report, including review. These are my working estimates.',
      'Clients can see delivery, opens and clicks on one page.',
    ],
  },
  {
    id: 'utm-tagger',
    name: 'UTM Tagger',
    context: 'Hyve Group',
    status: 'In use',
    built: 'Custom GPT (ChatGPT)',
    problem:
      'Every campaign link needs consistent UTM tags. Doing it by hand took about an hour per batch and risked typos that break reporting.',
    how: [
      'I give it the link and the email name. It applies our naming rules, adds the tags in the right order, and validates each link.',
      'It leaves out invalid links, download links, mailto, unsubscribe and anchor links.',
      'It adapts source and medium for other channels.',
      'Links come back ready to paste straight into HubSpot.',
    ],
    tested: [
      'Wrote a 30-case test set with an answer key covering standard and edge cases.',
      'Ran the 5 hardest edge cases: existing parameters and #fragments, old UTMs that must be replaced, special characters like & % and apostrophes, a link missing https://, and system links that should be excluded. 5/5 passed, matching the answer key character for character.',
      'Every tagged link is also checked in a test send and confirmed in campaign reporting.',
    ],
    result: [
      'An hour down to 5\u201310 minutes.',
      'Used by two colleagues, including one in digital marketing for other channels.',
      'Used across hundreds of sends with zero corrections needed.',
    ],
    links: [
      { label: 'Watch the demo on LinkedIn', href: 'https://lnkd.in/p/e6pUZh2U' },
      { label: 'Try a lighter version on this site', href: '/#utm' },
    ],
  },
  {
    id: 'email-scorecard',
    name: 'Email Scorecard',
    context: 'Hyve Group',
    status: 'Team tool',
    built: 'Scoring rubric',
    problem: 'No consistent quality bar for emails before they went out.',
    how: ['Scores an email draft out of 100 against Hyve\u2019s email best practices, with feedback on what to fix.'],
    tested: [
      'Used by the team as a pre-send quality gate for three months, starting early in my time at Hyve.',
      'Emails needed 80+ to be approved and were reworked until they passed.',
    ],
    result: ['A shared, repeatable quality standard.', 'Still available as a team tool.'],
  },
  {
    id: 'knowledge-bases',
    name: 'Knowledge bases and reusable skills',
    built: 'Custom GPTs (ChatGPT), Claude Projects and Skills',
    problem:
      'Event emails need accurate, specific details, and checking every draft against the event information by hand is slow.',
    how: [
      'I build agents on curated knowledge sources.',
      'At Hyve: GPTs loaded with uploaded files, including Hyve\u2019s email best practices and Fintech Meetup\u2019s event details.',
      'The Fintech Meetup GPT takes a drafted email and strengthens it with the right facts, angles and proof points.',
      'Claude Projects and Skills for repeatable work.',
    ],
  },
  {
    id: 'briefing-qa-assistant',
    name: 'Email briefing and QA assistant',
    context: 'Hyve Group',
    status: 'Built, not currently in use',
    problem:
      'Email requests came through a long form, approvals were slow, and it was hard to see when an email had actually been sent. A senior colleague asked me to make the email-building and QA process more reliable.',
    how: [
      'A colleague\u2019s team listed what they disliked about the process, I added my own list, and I compiled them into a spec.',
      'From the spec I built a conversational intake tool to replace the form, designed to structure each request, speed up sign-off and track send status.',
    ],
  },
  {
    id: 'b2b-outreach-agent',
    name: 'B2B outreach agent',
    context: 'Side business',
    built: 'Claude, spreadsheets',
    problem: 'Finding and contacting the right small businesses by hand is slow.',
    how: [
      'An agentic workflow finds UK vehicle styling shops, pulls contact details from their websites, and drafts personalised emails into a sheet.',
      'I check the shops and emails before anything is sent, and again afterwards, so there is always a human in the loop.',
    ],
    tested: [
      'Took a random sample of 20 shops it had contacted and checked whether each email matched what the shop already sells.',
      '19 out of 20 were right, including two shops that already sold the product, where the agent spotted it and changed its pitch.',
      'The one miss assumed a shop didn\u2019t sell something it did.',
    ],
    result: ['Led to replies and in-person meetings with prospects.'],
  },
  {
    id: 'ai-coding',
    name: 'Built with AI coding',
    context: 'Personal and side projects',
    built: 'Claude Code, GitHub, Vercel',
    list: [
      'This portfolio site, including the working UTM link builder and site search. Each case study is a single content file, and every change goes live automatically.',
      'A business website with a 600+ product catalogue.',
      'A prototype virtual try-on fashion app: upload a photo and clothes, see the try-on, save the look. Moved from Lovable to Claude Code via GitHub; uses Supabase and the Fashn.ai API.',
    ],
  },
  {
    id: 'ai-adoption',
    name: 'AI adoption and enablement',
    context: 'Hyve Group',
    list: [
      'Ran a short AI masterclass for my team.',
      'Shared the GPTs I built with Fintech Meetup\u2019s head of marketing, who asked for them.',
      'Made the case to my manager for a company Claude Max subscription, now used across the business.',
    ],
  },
];

export const testingMethod = [
  { step: 'Write the answer key first', text: 'I decide what a correct output looks like before running anything.' },
  { step: 'Pick edge cases on purpose', text: 'I choose the hard cases deliberately, not just the easy ones.' },
  { step: 'Test in a fresh chat', text: 'Each run starts clean, so earlier answers can\u2019t influence it.' },
  { step: 'Score against the key', text: 'Every output is checked against the answer key. If anything fails, I fix it and run it again.' },
  { step: 'Keep a human check', text: 'Test sends and a review happen before anything goes live.' },
];
