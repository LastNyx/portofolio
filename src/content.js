// Everything the page says lives here. Edit this file, not the components.

export const profile = {
  name: 'Benediktus Aprianto',
  role: 'Full-stack developer at GDI',
  place: 'Indonesia',
  since: 2018,
  // Leave email empty to hide the link.
  email: '',
  github: 'https://github.com/LastNyx',
  linkedin: 'https://www.linkedin.com/in/benediktus-aprianto-853167208/',
}

// Client work. Clients stay anonymous: domain, what I built, stack.
export const clientWork = [
  {
    title: 'ERP for an industrial gas and tyre distributor',
    status: 'In production',
    summary:
      'Sales, purchasing, inventory and gas-cylinder production in one system, with the books kept inside it: every invoice, receipt and production order posts its own journal.',
    detail: [
      'Moved the client off a legacy desktop accounting package: about 6,500 products, opening stock and open receivables matched code by code against the old system before the cut-over.',
      'Credit limits per customer and per customer group, checked against real open invoices.',
      'Versioned server and web releases with a written upgrade procedure for production.',
    ],
    stack: ['NestJS', 'TypeORM', 'MySQL', 'React'],
  },
  {
    title: 'Fleet rental and contract management',
    status: 'Rebuild in progress',
    summary:
      'A rewrite of an old desktop program for a vehicle rental company: contracts, vehicle transfers between projects, fuel tanks and fuel transfers.',
    detail: [
      'Approving a fuel transfer between two projects books its own journal in the same database transaction, so stock and accounts never drift apart.',
      'Behaviour is ported from the old program screen by screen, with the rules written into an in-app FAQ for the users.',
    ],
    stack: ['NestJS', 'TypeORM', 'PostgreSQL', 'React', 'Ant Design'],
  },
  {
    title: 'Multi-store retail point of sale',
    status: 'In production',
    summary:
      'Each store runs its own server that keeps selling when the internet drops; the tills talk only to their store server, and stores sync with one central system.',
    detail: [
      'Central hands out versioned till releases on two channels: pilot stores get a build first, and it is promoted to every other store without rebuilding.',
      'An urgent release prompts the till as soon as the cart is empty instead of waiting for closing time.',
    ],
    stack: ['NestJS', 'PostgreSQL', 'React', 'Tailwind'],
  },
  {
    title: 'ERP you can ask questions from chat',
    status: 'Ongoing',
    summary:
      'A multi-tenant ERP with an MCP server and a Telegram bot on top, so staff can look up stock or invoices from a chat instead of opening the web app.',
    detail: [],
    stack: ['NestJS', 'PostgreSQL', 'React', 'MCP', 'Telegram Bot API'],
  },
  {
    title: 'Offline sales-order app for field sales',
    status: 'In development',
    summary:
      'An Android app for salespeople who visit shops without signal: orders are written offline, synced when a connection comes back, and exported to Excel for the client\'s accounting system.',
    detail: [],
    stack: ['Kotlin', 'Android', 'Room', 'NestJS'],
  },
  {
    title: 'Team CI and deploy gate',
    status: 'In use at GDI',
    summary:
      'Pull-request checks, rule checks and a deploy gate for the GDI team\'s repositories, so a change reaches a client server only after it passes the same checks every time.',
    detail: [],
    stack: ['GitHub Actions', 'Docker'],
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

// Work from the 2022 portfolio, kept short.
export const earlier = [
  { title: 'Point of sale for a grocery store', stack: 'Laravel Livewire', year: 2022 },
  { title: 'Photo-sharing blog with a REST API', stack: 'Laravel, Vue', year: 2022 },
  { title: 'Delivery-note system for a cracker wholesaler', stack: 'Laravel', year: 2022 },
]

export const stack = [
  { area: 'Backend', items: 'NestJS, TypeORM, Go, Python, Laravel' },
  { area: 'Frontend', items: 'Vue 3, React, Tailwind, TypeScript' },
  { area: 'Mobile & desktop', items: 'Kotlin, Jetpack Compose, Electron, Tauri' },
  { area: 'Data', items: 'PostgreSQL, MySQL, pgvector' },
  { area: 'Ops', items: 'Docker, GitHub Actions, Tailscale, Linux' },
]
