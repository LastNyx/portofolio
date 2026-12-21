// Everything the page says lives here. Edit this file, not the components.

export const profile = {
  name: 'Benediktus Aprianto',
  role: 'Full-stack Developer at PT Grha Digital Indonesia',
  place: 'West Kalimantan, Indonesia',
  since: 2018,
  // Leave email empty to hide the link.
  email: '',
  github: 'https://github.com/LastNyx',
  linkedin: 'https://www.linkedin.com/in/benediktus-aprianto-853167208/',
}

// Same roles and dates as LinkedIn.
export const experience = [
  {
    role: 'Full-stack Developer',
    org: 'PT Grha Digital Indonesia',
    kind: 'Full-time, on-site',
    from: 'May 2022',
    to: 'Present',
    note: 'NestJS REST APIs and React TypeScript front ends for ERP, point of sales and accounting systems. Projects below.',
  },
  {
    role: 'Odoo Developer',
    org: 'Akselerasi Teknologi Investama',
    kind: 'Freelance',
    from: 'Mar 2024',
    to: 'Sep 2024',
    note: 'Completed several tasks for the report module.',
  },
  {
    role: 'Web Developer',
    org: 'Freelance',
    kind: '',
    from: 'Nov 2021',
    to: 'Mar 2023',
    note: 'Created and maintained a simple point of sales system built with Laravel Livewire, and a private-access blog with Laravel and Vue 3 hosted on Heroku. Later moved a client\'s point of sales system to NestJS and React TypeScript.',
  },
]

// Work at GDI. Clients stay anonymous: what the business does, what I built, stack.
export const clientWork = [
  {
    title: 'Integrated POS, inventory, logistic and HR system',
    status: 'In production',
    summary:
      'Built for a local tire, retread tire, roof and oxygen company, on top of the company base project. Since then extending it with item production, accounting and reporting.',
    detail: [
      'Every invoice, receipt and production order posts its own journal, so the books are kept inside the same system.',
      'Moved the client off their old desktop accounting software: about 6,500 products, opening stock and open receivables matched code by code before the cut-over.',
      'Credit limits per customer and per customer group, checked against real open invoices.',
    ],
    stack: ['NestJS', 'TypeORM', 'MySQL', 'React TypeScript'],
  },
  {
    title: 'Heavy vehicle rental system',
    status: 'Rebuilding',
    summary:
      'Part of the team that is rebuilding and fixing a heavy vehicle rental system: contracts, vehicle transfers between projects, fuel tanks and fuel transfers.',
    detail: [
      'Approving a fuel transfer between two projects books its own journal in the same database transaction, so stock and accounts stay in step.',
      'Behaviour is ported from the old program screen by screen, with the rules written into an in-app FAQ for the users.',
    ],
    stack: ['NestJS', 'TypeORM', 'PostgreSQL', 'React TypeScript'],
  },
  {
    title: 'Point of sales for a local supermarket',
    status: 'In production',
    summary:
      'Member of the team that built it. Each store runs its own server so the tills keep selling when the internet drops, and stores sync with one central system.',
    detail: [
      'New till versions go to pilot stores first, then get promoted to every other store without a rebuild.',
    ],
    stack: ['NestJS', 'Electron', 'React TypeScript', 'PostgreSQL'],
  },
  {
    title: 'Accounting microservice',
    status: 'In use',
    summary:
      'A REST API that handles the accounting transactions for several of the newer projects, so each project does not need its own journal and ledger code.',
    detail: [],
    stack: ['NestJS', 'TypeORM', 'MySQL'],
  },
  {
    title: 'Company base project',
    status: 'In use',
    summary:
      'Helped create the base project the company starts new work from: services, error handler, authentication and authorization, and front-end templates.',
    detail: [],
    stack: ['NestJS', 'React TypeScript'],
  },
  {
    title: 'Hospital canteen management',
    status: 'Feature work',
    summary: 'Added features to an existing hospital canteen management project.',
    detail: [],
    stack: ['Laravel', 'Vanilla JS'],
  },
  {
    title: 'ERP with a chat assistant',
    status: 'Ongoing',
    summary:
      'An ERP with an MCP server and a Telegram bot on top, so staff can look up stock or invoices from a chat instead of opening the web app.',
    detail: [],
    stack: ['NestJS', 'PostgreSQL', 'React TypeScript', 'MCP'],
  },
  {
    title: 'Offline sales-order app',
    status: 'In development',
    summary:
      'An Android app for salespeople who visit shops without signal: orders are written offline, synced when the connection comes back, and exported to Excel for the client\'s accounting software.',
    detail: [],
    stack: ['Kotlin', 'Room', 'NestJS'],
  },
]

// My own projects. `repo` set = public on GitHub.
export const ownWork = [
  {
    title: 'hermes-dev-team',
    summary:
      'A small dev team for an AI agent: a planner hands tickets to headless dev, reviewer, docs and researcher workers, each locked to an allow-list. A worker that switches branches or pushes fails the run.',
    stack: ['Python', 'Claude Code'],
    repo: 'https://github.com/LastNyx/hermes-dev-team',
  },
  {
    title: 'hermes-mobile-remote',
    summary:
      'Android remote for Hermes Agent: chat, follow live runs and approve tool calls from the phone, through a small bridge on the PC over local Wi-Fi with a pinned certificate, or Tailscale.',
    stack: ['Kotlin', 'Jetpack Compose', 'Python'],
    repo: 'https://github.com/LastNyx/hermes-mobile-remote',
  },
  {
    title: 'guisedesk',
    summary:
      'A Linux-first desktop app for chat and social accounts, each one in its own sealed browser session.',
    stack: ['Electron', 'TypeScript'],
    repo: 'https://github.com/LastNyx/guisedesk',
  },
  {
    title: 'Nyx',
    summary:
      'My always-on personal agent. It runs chat, a Kanban board of coding workers and nightly routines on one machine, with a shared memory server behind it.',
    stack: ['Python', 'PostgreSQL', 'pgvector', 'Kotlin'],
    repo: '',
  },
  {
    title: 'saku',
    summary:
      'Personal money tracker: transactions, budgets, net worth and Indonesian stock prices, with a web app and an Android app on top of one API.',
    stack: ['Go', 'PostgreSQL', 'Vue 3', 'Kotlin'],
    repo: '',
  },
  {
    title: 'Hearthvein',
    summary: 'A techno-fantasy city builder, made in my spare time.',
    stack: ['Godot 4', 'GDScript'],
    repo: 'https://github.com/LastNyx/hearthvein',
  },
]

export const stack = [
  { area: 'Backend', items: 'NestJS, TypeORM, Laravel, Go, Python, Odoo' },
  { area: 'Frontend', items: 'React TypeScript, Vue 3, Tailwind, Laravel Livewire' },
  { area: 'Mobile & desktop', items: 'Kotlin, Jetpack Compose, Electron' },
  { area: 'Data', items: 'PostgreSQL, MySQL' },
  { area: 'Ops', items: 'Docker, GitHub Actions, Linux' },
]
