// All the words, links and lists on the site live here.
// Edit this file to change content; the pages read from it.
//
// PLACEHOLDERS: any value still written as [LIKE THIS] is unconfigured.
// Components call isPlaceholder() and hide the element rather than render a
// broken link or an invented fact. Search this file for "TODO(owner)".

/** True when a value is missing or still a [BRACKETED] placeholder. */
export function isPlaceholder(v?: string | null): boolean {
  if (!v) return true
  const t = v.trim()
  return t === "" || (t.startsWith("[") && t.endsWith("]"))
}

/** The value, or undefined when it is still a placeholder. */
export function real(v?: string | null): string | undefined {
  return isPlaceholder(v) ? undefined : (v as string).trim()
}

// TODO(owner): set NEXT_PUBLIC_SITE_URL in .env.local once the domain is registered.
// Used for metadataBase, canonical URLs, sitemap.xml, robots.txt and JSON-LD.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "")

export const site = {
  brand: "Vecta Tech",
  // TODO(owner): the registered company name, for the legal pages and JSON-LD.
  legalName: "[REGISTERED COMPANY NAME]",
  tagline: "Software engineering and cybersecurity, built in Tanzania.",
  description:
    "Web and mobile apps, enterprise systems and business products from one Dar es Salaam team that also security-tests everything it builds.",
  // Owner contact, confirmed 15 Dec 2026. These are published on the site:
  email: "msekena.d@gmail.com",
  phone: "+255 749 604 110",
  // WhatsApp, in wa.me form: country code first, digits only, no + and no spaces.
  // Set, the contact form hands the enquiry to WhatsApp instead of posting it to
  // the Resend route  -  see components/ContactForm.tsx. Empty falls back to email.
  whatsapp: "255749604110",
  location: "Dar es Salaam, Tanzania",
  address: {
    // TODO(owner): street address, for LocalBusiness JSON-LD and the contact page.
    street: "[STREET ADDRESS]",
    city: "Dar es Salaam",
    region: "Dar es Salaam",
    postal: "[P.O. BOX]",
    country: "TZ",
  },
  hours: "Monday to Friday, 08:30 - 17:30 EAT",
  responsePromise: "We reply within one working day.",
  // TODO(owner): a Cal.com or Calendly link makes booking the primary path.
  bookingUrl: "",
  bookingLabel: "Book a free 30-minute scoping call",
  // No customer app login yet  -  the nav link stays hidden while this is empty.
  loginUrl: "",
  social: [
    // TODO(owner): replace with real profile URLs. Entries left empty are not rendered.
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vecta-technologies-ltd-technologies-ltd-bb2445456" },
    { label: "Instagram", href: "" },
    { label: "X", href: "" },
  ],
}

/** Contact routes that are live right now. */
export const legal = {
  // Both fall back to site.email, which is where these requests go for now.
  // Set a dedicated address here if you later split the inboxes.
  privacyEmail: "",
  securityEmail: "",
  disclosureSla: "We acknowledge reports within three working days.",
  retention: "We keep enquiry data for 24 months, then delete it.",
  governingLaw: "the laws of the United Republic of Tanzania",
  subprocessors: [
    { name: "Vercel", use: "Website hosting", where: "EU / US" },
    { name: "Resend", use: "Delivery of contact-form emails", where: "EU / US" },
  ],
  // Flip to true once a lawyer has reviewed /privacy and /terms.
  reviewed: false,
}

export type NavItem = { label: string; href: string; text?: string }

export const servicesNav: NavItem[] = [
  { label: "Software engineering", href: "/services/software-engineering", text: "Web, mobile, UI/UX and enterprise systems" },
  { label: "Cybersecurity", href: "/services/cybersecurity", text: "Testing, monitoring, training and compliance" },
]

/* ---------------------------------------------------------------- services */

export const softwareServices = [
  {
    title: "Web applications",
    text: "Customer portals, dashboards and internal tools that load fast on Tanzanian networks.",
    items: ["Responsive web apps", "Admin and reporting dashboards", "M-Pesa, Airtel Money and SMS integrations", "Secure login and user roles"],
  },
  {
    title: "Mobile applications",
    text: "Android and iOS apps your customers and field staff use every day.",
    items: ["Cross-platform apps", "Offline-first data sync", "Push notifications", "Play Store and App Store release"],
  },
  {
    title: "UI and UX design",
    text: "Screens people understand at first use, tested with real users before any code.",
    items: ["User research and flows", "Wireframes and clickable prototypes", "Design systems", "English and Swahili interfaces"],
  },
  {
    title: "Enterprise software",
    text: "Management systems and platforms that handle many users, branches and transactions.",
    items: ["Custom platform architecture", "Role-based access control", "Workflow automation and notifications", "Scalable cloud hosting"],
  },
]

export const tech = ["Next.js", "React", "Flutter", "FastAPI", "Node.js", "PostgreSQL", "Redis", "Docker", "AWS"]

export const securityServices = [
  {
    title: "Penetration testing",
    text: "Manual and tool-assisted testing of web apps, APIs, mobile apps and networks, mapped to the OWASP Top 10.",
    out: "A findings report ranked by risk, with proof and fixes, plus a free retest.",
  },
  {
    title: "Cloud security review",
    text: "Configuration review of your AWS, Azure or Google Cloud accounts: identity, storage, network and logging.",
    out: "A misconfiguration list and a hardening plan.",
  },
  {
    title: "SOC monitoring and incident response",
    text: "Log collection, alert triage and a clear plan for what happens when something goes wrong.",
    out: "Monitoring set-up, response playbooks and monthly reports.",
  },
  {
    title: "Threat intelligence",
    text: "Tracking of leaked credentials, look-alike domains and threats aimed at your sector in East Africa.",
    out: "Regular briefings and early-warning alerts.",
  },
  {
    title: "Security awareness and phishing simulation",
    text: "Realistic phishing campaigns and short training that changes how staff click.",
    out: "Campaign results, training sessions and a click-rate trend.",
  },
  {
    title: "Policy and compliance",
    text: "Security policies and controls aligned with ISO 27001/27002 and Tanzania's Personal Data Protection Act.",
    out: "A gap assessment and ready-to-adopt policies.",
  },
]

export const assessmentSteps = [
  { title: "Scope", text: "We agree what is in and out of bounds, the test window and who to call." },
  { title: "Test", text: "Automated scanning first, then manual testing of the logic scanners miss." },
  { title: "Report", text: "Every finding with its risk, proof and the exact fix, plus a summary for management." },
  { title: "Fix", text: "We walk your developers through the fixes, or make them ourselves." },
  { title: "Retest", text: "We test again and confirm each finding is closed." },
]

export const deliverySteps = [
  { title: "Discover", text: "We learn how your business works, who uses the system and what success looks like." },
  { title: "Design", text: "Screens, data model and a threat model agreed before any code." },
  { title: "Build", text: "Weekly sprints with a demo and your feedback each time." },
  { title: "Test", text: "Automated tests, real-device checks and a security test before launch." },
  { title: "Launch and support", text: "We deploy, train your team and stay close for fixes and improvements." },
]

export const engagementModels = [
  { title: "Fixed-scope project", text: "A clear price and timeline for a defined piece of work." },
  { title: "Dedicated team", text: "Engineers who work as part of your team, month by month." },
  { title: "Support retainer", text: "Ongoing fixes, updates and improvements after launch." },
  { title: "Security retainer", text: "Quarterly testing, monitoring and staff training on one contract." },
]

/* ---------------------------------------------------------------- products */

export type Product = {
  slug: string
  name: string
  short: string
  tagline: string
  text: string
  features: { title: string; text: string }[]
  forWho: string[]
  /** Set once a real screenshot exists, e.g. "/products/pos.png". */
  screenshot?: string
  /** "none" | "planned" | "live"  -  drives the demo CTA on the product page. */
  demo: "none" | "planned" | "live"
  demoUrl?: string
}

export const products: Product[] = [
  {
    slug: "pos",
    name: "POS",
    short: "Sell at the counter, track every shilling",
    tagline: "A point of sale that works at the counter, on a phone and offline.",
    text: "Ring up sales, take cash and mobile money, print or send receipts and see the day's takings from anywhere.",
    features: [
      { title: "Fast checkout", text: "Barcode scanning, quick keys and split payments in cash, card or mobile money." },
      { title: "Works offline", text: "Keep selling when the network drops; sales sync when it comes back." },
      { title: "Stock that follows sales", text: "Every sale updates stock, with low-stock alerts per branch." },
      { title: "Receipts your way", text: "Print, SMS or WhatsApp receipts, with your logo and TIN." },
      { title: "Staff and shifts", text: "Cashier logins, shift opening and closing, and till reconciliation." },
      { title: "Daily reports", text: "Sales by product, staff and branch, ready each evening." },
    ],
    forWho: ["Shops and supermarkets", "Pharmacies", "Restaurants and cafés", "Hardware stores"],
    // TODO(owner): add /public/products/pos.png and set screenshot: "/products/pos.png"
    demo: "planned",
  },
  {
    slug: "erp",
    name: "ERP",
    short: "Stock, purchases, accounts and branches in one place",
    tagline: "Run purchasing, stock, sales and accounts from one system.",
    text: "One record of what you buy, hold, sell and owe, across every branch, with reports your accountant can use.",
    features: [
      { title: "Inventory", text: "Stock across warehouses and branches, transfers, batches and expiry dates." },
      { title: "Purchasing", text: "Purchase orders, supplier records, goods received and supplier balances." },
      { title: "Sales and invoicing", text: "Quotes, invoices, credit sales and customer statements." },
      { title: "Accounting", text: "Chart of accounts, journals, VAT and profit and loss." },
      { title: "Approvals", text: "Set who can approve purchases, discounts and write-offs." },
      { title: "Connected to POS", text: "Counter sales from Vecta POS post straight into the books." },
    ],
    forWho: ["Wholesalers and distributors", "Manufacturers", "Multi-branch retailers", "Growing SMEs"],
    // TODO(owner): add /public/products/erp.png and set screenshot: "/products/erp.png"
    demo: "planned",
  },
  {
    slug: "events",
    name: "Events",
    short: "Invitations, tickets and check-in",
    tagline: "Plan an event, sell tickets and check guests in at the door.",
    text: "From weddings to conferences: guest lists, digital invitations, ticket sales with mobile money and QR check-in.",
    features: [
      { title: "Guest lists", text: "Import guests, group them and track who has confirmed." },
      { title: "Digital invitations", text: "Send invitations by SMS and WhatsApp with a personal link." },
      { title: "Ticket sales", text: "Sell tiers of tickets online and get paid by mobile money." },
      { title: "QR check-in", text: "Scan tickets at the door from any phone, with live headcount." },
      { title: "Contributions", text: "Track pledges and contributions from family and sponsors." },
      { title: "Event budget", text: "Plan costs against contributions and ticket income." },
    ],
    forWho: ["Wedding and send-off committees", "Conference organisers", "Churches and associations", "Event agencies"],
    // TODO(owner): add /public/products/events.png and set screenshot: "/products/events.png"
    demo: "planned",
  },
  {
    slug: "hr-payroll",
    name: "HR & Payroll",
    short: "Staff records, leave and monthly payroll",
    tagline: "Pay your team correctly and on time, every month.",
    text: "Employee records, leave and attendance, and payroll with PAYE, NSSF and other statutory deductions worked out for you.",
    features: [
      { title: "Employee records", text: "Contracts, documents, bank details and job history in one place." },
      { title: "Leave and attendance", text: "Leave requests and approvals, and attendance from a phone or clock-in device." },
      { title: "Payroll runs", text: "Monthly payroll with allowances, deductions and loans." },
      { title: "Statutory deductions", text: "PAYE, NSSF, WCF and SDL calculated and reported." },
      { title: "Payslips", text: "Payslips by email or SMS, and a self-service portal for staff." },
      { title: "Bank and mobile payouts", text: "Export payment files for your bank or pay by mobile money." },
    ],
    forWho: ["SMEs with 5 to 500 staff", "Schools and clinics", "NGOs", "Hotels"],
    // TODO(owner): add /public/products/hr-payroll.png and set screenshot: "/products/hr-payroll.png"
    demo: "planned",
  },
]

/* ------------------------------------------------------------ integrations */
// Mark anything not live yet with planned: true  -  it renders as "(planned)".
export const integrations: { group: string; items: { name: string; planned?: boolean }[] }[] = [
  {
    group: "Mobile money",
    items: [{ name: "M-Pesa" }, { name: "Airtel Money" }, { name: "Mixx by Yas" }, { name: "HaloPesa" }],
  },
  {
    group: "Banks",
    // TODO(owner): remove any bank you do not actually integrate with.
    items: [{ name: "CRDB" }, { name: "NMB" }, { name: "NBC" }],
  },
  {
    group: "Messaging",
    items: [{ name: "SMS gateways" }, { name: "WhatsApp Business", planned: true }],
  },
  {
    group: "Compliance",
    items: [{ name: "TRA EFD receipts", planned: true }],
  },
]

/* ---------------------------------------------------------------- work */
// TODO(owner): replace these four cards with real projects.
// Confidential clients are fine  -  name the sector instead: "Retail chain, 12 branches".
// category: "Software" or "Security"
export type Project = {
  title: string
  client: string
  category: string
  year: string
  text: string
  /** One sentence with a number in it. Shown large on the card. */
  result?: string
  tags: string[]
  href: string
}

export const projects: Project[] = [
  {
    title: "[Project name]",
    client: "[Client or sector]",
    category: "Software",
    year: "2026",
    text: "[One or two sentences on the problem and what you built.]",
    result: "[Result with a number, e.g. Stock-outs down 30% across 4 branches]",
    tags: ["Web app", "Next.js"],
    href: "",
  },
  {
    title: "[Project name]",
    client: "[Client or sector]",
    category: "Security",
    year: "2026",
    text: "[One or two sentences on the assessment and what it found or fixed.]",
    result: "[Result with a number, e.g. 14 findings closed, 3 critical]",
    tags: ["Penetration test", "Report"],
    href: "",
  },
  {
    title: "[Project name]",
    client: "[Client or sector]",
    category: "Software",
    year: "2026",
    text: "[One or two sentences on the problem and what you built.]",
    result: "[Result with a number]",
    tags: ["Mobile app", "Flutter"],
    href: "",
  },
  {
    title: "[Project name]",
    client: "[Client or sector]",
    category: "Security",
    year: "2026",
    text: "[One or two sentences on the work.]",
    result: "[Result with a number]",
    tags: ["Phishing simulation", "Training"],
    href: "",
  },
]
/** Projects that are filled in. Placeholder cards never reach a page. */
export const liveProjects = projects.filter(
  (p) => !isPlaceholder(p.title) && !isPlaceholder(p.text),
)

/* --------------------------------------------------------- case studies */
// Longer-form proof. Nothing renders until headline and body are filled in.
export type CaseStudy = {
  slug: string
  headline: string
  client: string
  metric: string
  metricLabel: string
  body: string
  quote?: string
  attribution?: string
}

// TODO(owner): three real case studies. Problem -> what we built -> result.
export const caseStudies: CaseStudy[] = [
  {
    slug: "case-1",
    headline: "[Outcome in one line, with the number]",
    client: "[Client or sector]",
    metric: "[30%]",
    metricLabel: "[fewer stock-outs]",
    body: "[Three to five sentences: what was broken, what we built, what changed.]",
    quote: "",
    attribution: "",
  },
  {
    slug: "case-2",
    headline: "[Outcome in one line, with the number]",
    client: "[Client or sector]",
    metric: "[number]",
    metricLabel: "[what it measures]",
    body: "[Three to five sentences: what was broken, what we built, what changed.]",
    quote: "",
    attribution: "",
  },
  {
    slug: "case-3",
    headline: "[Outcome in one line, with the number]",
    client: "[Client or sector]",
    metric: "[number]",
    metricLabel: "[what it measures]",
    body: "[Three to five sentences: what was broken, what we built, what changed.]",
    quote: "",
    attribution: "",
  },
]

/* --------------------------------------------------------- testimonials */
// Only real, permitted quotes. An entry with a placeholder quote is not rendered.
export type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
  /** e.g. "/testimonials/name.jpg". Falls back to initials when absent. */
  photo?: string
}

// TODO(owner): paste real quotes here. Up to 30 words each, in their own words.
export const testimonials: Testimonial[] = [
  { quote: "[Quote, up to 30 words]", name: "[Full name]", role: "[Role]", company: "[Company]" },
  { quote: "[Quote, up to 30 words]", name: "[Full name]", role: "[Role]", company: "[Company]" },
  { quote: "[Quote, up to 30 words]", name: "[Full name]", role: "[Role]", company: "[Company]" },
]

/* ---------------------------------------------------------- client logos */
// Only show logos you have written permission to use.
export type ClientLogo = { name: string; src?: string }

export const logoStrip = {
  label: "Trusted by teams across Tanzania",
  // TODO(owner): real client names. Add src: "/logos/name.svg" where you have a file.
  logos: [
    { name: "[Client 1]" },
    { name: "[Client 2]" },
    { name: "[Client 3]" },
    { name: "[Client 4]" },
    { name: "[Client 5]" },
  ] as ClientLogo[],
}

/* --------------------------------------------------------- outcome stats */
// Outcomes, not catalogue counts. Leave a number as a placeholder to hide the row.
export const outcomeStats = [
  // TODO(owner): real numbers you can stand behind.
  { n: "[40]+", l: "systems shipped and supported" },
  { n: "[12]", l: "branches running Vecta POS daily" },
  { n: "100%", l: "of releases security-tested before launch" },
]

/* ---------------------------------------------------------------- pricing */
// We sell work as one-off projects, not monthly subscriptions, so there is no
// billing toggle. Prices are the starting price for that package.

export const billing = {
  currency: "TZS",
  priceNote: "Prices exclude VAT. Final scope and price are confirmed after a free scoping call.",
}

/** Formats 300000 as "300,000". */
export function money(n: number): string {
  return n.toLocaleString("en-US")
}

export type Package = {
  slug: string
  name: string
  /** One-off price in shillings. null means quoted per job. */
  price: number | null
  priceLabel?: string
  unit: string
  text: string
  items: string[]
  /** Costs the client pays directly, shown apart from the package price. */
  clientCosts?: string[]
  featured: boolean
  cta: { label: string; href: string }
}

/** The three build packages. Comparable, so they get a comparison table. */
export const packages: Package[] = [
  {
    slug: "website",
    name: "Simple Website",
    price: 300000,
    unit: "one-off project price",
    text: "A clean, fast website that presents your business well.",
    items: [
      "Responsive design (mobile and desktop)",
      "5 to 9 pages",
      "Contact form and WhatsApp button",
      "Basic SEO and SSL",
      "Hosting free for the first year",
      "Support for 2 weeks",
    ],
    clientCosts: [".co.tz domain, TZS 25,000/yr", ".com domain, TZS 50,000/yr"],
    featured: false,
    cta: { label: "Get started", href: "/contact" },
  },
  {
    slug: "system",
    name: "System",
    price: 700000,
    unit: "one-off project price",
    text: "A web system to run your operations and reports.",
    items: [
      "Login and roles, dashboard, full CRUD",
      "Reports and exports (PDF and Excel)",
      "Basic notifications",
      "Backup and security",
      "Training and documentation",
      "Support for 1 month",
    ],
    clientCosts: [
      ".co.tz domain, TZS 25,000/yr",
      ".com domain, TZS 50,000/yr",
      "Server, from about USD 6/month",
    ],
    featured: true,
    cta: { label: "Get started", href: "/contact" },
  },
  {
    slug: "app",
    name: "Desktop & Mobile App",
    price: 1200000,
    unit: "one-off project price",
    text: "A cross-platform app for desktop and mobile.",
    items: [
      "Android and iOS, or desktop",
      "Offline-first with sync, where needed",
      "Push notifications",
      "Login, profile and settings",
      "Basic admin panel",
      "Support for 3 months, with minor updates",
    ],
    clientCosts: ["Server, from about USD 6/month"],
    featured: false,
    cta: { label: "Get started", href: "/contact" },
  },
]

/** Quoted engagements. Priced per job, so they sit apart from the packages. */
export const advisory: Package[] = [
  {
    slug: "cybersecurity",
    name: "Cybersecurity consultancy",
    price: null,
    priceLabel: "Custom quote",
    unit: "priced by scope",
    text: "Independent advice on risk, audits and compliance.",
    items: [
      "Security risk assessment",
      "Audit and compliance readiness",
      "Policy and governance review",
      "Prioritised roadmap",
    ],
    featured: false,
    cta: { label: "Get started", href: "/contact" },
  },
  {
    slug: "ai-automations",
    name: "AI Automations",
    price: null,
    priceLabel: "Custom quote",
    unit: "priced by scope",
    text: "Automating repetitive desk work so your team spends less time on it.",
    // TODO(owner): confirm the bullet points for this service. Left empty on
    // purpose rather than guessing at capabilities you may not offer.
    items: [],
    featured: false,
    cta: { label: "Get started", href: "/contact" },
  },
]

/**
 * Feature comparison across the three build packages.
 * Values: a string, or true/false for a tick or cross.
 */
export const compareRows: { feature: string; website: string | boolean; system: string | boolean; app: string | boolean }[] = [
  { feature: "Pages or screens", website: "5 to 9 pages", system: "Unlimited", app: "Unlimited" },
  { feature: "Works on mobile", website: true, system: true, app: true },
  { feature: "Login and user roles", website: false, system: true, app: true },
  { feature: "Dashboard and CRUD", website: false, system: true, app: true },
  { feature: "Reports and exports", website: false, system: "PDF and Excel", app: "Basic admin panel" },
  { feature: "Works offline", website: false, system: false, app: "Where needed" },
  { feature: "Push notifications", website: false, system: "Basic", app: true },
  { feature: "Native app stores", website: false, system: false, app: "Android and iOS" },
  { feature: "Training and documentation", website: false, system: true, app: true },
  { feature: "Support included", website: "2 weeks", system: "1 month", app: "3 months" },
  { feature: "Hosting", website: "Free first year", system: "Client's server", app: "Client's server" },
]

export const servicePricing = [
  { title: "Dedicated team", price: "Monthly", text: "Engineers who work as part of your team, billed per engineer per month, with no long lock-in." },
  { title: "Support retainer", price: "Monthly", text: "A set number of hours each month for fixes, updates and improvements after launch." },
  { title: "Security assessment", price: "Quoted", text: "Priced by scope: the number of apps, endpoints or hosts in the test." },
  { title: "Security retainer", price: "Quarterly", text: "Testing, monitoring and staff training on one ongoing contract." },
]

/* ---------------------------------------------------------------- faq */

export const faqs = [
  { q: "Do you only work with Tanzanian businesses?", a: "Most of our clients are in Tanzania and East Africa, but we work remotely with clients anywhere." },
  { q: "Can you build and test the same system?", a: "Yes. Every system we build gets a security test before launch. For an independent view, we can test software built by others too." },
  { q: "Do your products work with mobile money?", a: "Yes. POS, Events and HR & Payroll take or send payments by mobile money." },
  { q: "How long does a project take?", a: "A focused web app is often 6 to 12 weeks; we give you a timeline after scoping." },
  { q: "Will testing break our live system?", a: "We agree the scope and test window with you first, and can test a staging copy instead of production." },
  { q: "Who owns the code you write for us?", a: "On custom projects you own the code once the project is paid for." },
]

/* ---------------------------------------------------------------- founder */
// The owner, shown on /about. Written from the CV supplied 15 Dec 2026.
// The section stays hidden while name, role or bio is a placeholder, so the
// page never ships a card that says [YOUR FULL NAME].
// TODO(owner): add a portrait and set photo. Until then the card draws the
// stand-in in components/Avatar.tsx.
export const founder = {
  name: "David Msekena",
  role: "Founder and CEO",
  /** Two to four sentences. What you build, what you have shipped, what you care about. */
  bio: "David founded Vecta Tech to bring the security work he had been doing inside a bank to the businesses that cannot keep a security team of their own. At Exim Bank he onboarded on-premises and cloud servers to Microsoft Defender for Endpoint, ran detection and response through Microsoft Sentinel, and wrote KQL queries to hunt lateral movement and anomalous account behaviour. He has since assessed web applications and APIs for broken authentication and data exposure, and built threat intelligence on OpenCTI mapped to MITRE ATT&CK.",
  /**
   * Optional second paragraph. Left empty is fine  -  one is enough.
   */
  bioMore: "He holds a First Class degree in Cyber Security from the Institute of Finance Management in Dar es Salaam, ranked in the top 2% at CTFzone Labs across binary exploitation, web, forensics and malware analysis, and designed and built PhishGuard, a phishing-detection extension for Gmail and Outlook. He is a founding member of the IFM Cyber Security Club.",
  /** A file in /public, e.g. "/images/founder.jpg". Portrait, at least 800px wide. */
  photo: "",
  /** Optional. Certifications, degrees, memberships. Placeholders are dropped. */
  credentials: [
    "BSc Cyber Security, First Class  -  IFM",
    "CRTA",
    "TCM Linux 100",
    "Microsoft Azure Fundamentals (in progress)",
  ] as string[],
  /** Optional. A personal LinkedIn, GitHub or similar. Empty hrefs are dropped. */
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/david-msekena-29bb8b296" },
    { label: "GitHub", href: "https://github.com/Met4man" },
  ] as { label: string; href: string }[],
}

/** The founder section renders only once the words are real. */
export const founderLive =
  !isPlaceholder(founder.name) && !isPlaceholder(founder.role) && !isPlaceholder(founder.bio)
