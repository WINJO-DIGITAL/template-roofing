/* =====================================================================
   SITE CONFIG — the ONE file to edit when reusing this template.
   Change brand, contact details, colours, services, areas, reviews,
   FAQs and feature switches here. Everything else reads from this file.
   ===================================================================== */
window.SITE_CONFIG = {
  /* ---- Template / preview notice ---------------------------------- */
  template: {
    isPreview: true,
    notice: "WINJO Digital Template Preview — example business, contact details and reviews are for demonstration only."
  },

  /* ---- Brand ------------------------------------------------------ */
  brand: {
    name: "Ridgeline Roofing & Guttering",
    shortName: "Ridgeline",
    tagline: "Roofing & Exterior Specialists",
    logoMark: "R",                 // letter used in the logo badge
    region: "Lancashire & North West",
    url: "https://template-roofing-khaki.vercel.app"
  },

  /* ---- Contact ---------------------------------------------------- */
  contact: {
    phoneDisplay: "01253 496004",
    phoneTel: "+441253496004",
    whatsappDisplay: "07700 900104",
    whatsappNumber: "447700900104",   // international format, no +
    email: "hello@example.com",
    baseTown: "Blackpool",
    addressRegion: "Lancashire",
    postcodeArea: "FY",
    hours: "Mon–Sat 7:30am–6pm · Emergency call-outs"
  },

  /* ---- Theme (drives the CSS variables) --------------------------- */
  theme: {
    slate: "#1C242B",
    slateDeep: "#12181D",
    stone: "#F5F4F0",
    stoneDark: "#E8E5DD",
    accent: "#C84B31",
    accentDark: "#A63B25",
    fontHeading: "'Barlow Condensed', 'Arial Narrow', sans-serif",
    fontBody: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif"
  },

  /* ---- Feature switches ------------------------------------------- */
  features: {
    triage: true,
    projects: true,
    reviews: true,
    areas: true,
    faq: true,
    whatsapp: true,
    stickyBar: true
  },

  /* ---- Photography (local files in assets/images) ------------------ */
  images: {
    hero: { src: "/assets/images/slate-terraced-houses.jpg", alt: "Row of British terraced houses with slate pitched roofs" },
    report: { src: "/assets/images/roofer-laying-slate.jpg", alt: "Roofer fitting new slates on a pitched roof" }
  },

  /* ---- Enquiry endpoint ------------------------------------------ */
  enquiry: {
    endpoint: "/api/enquiry"
  },

  /* ---- Hero ------------------------------------------------------- */
  hero: {
    eyebrow: "Roofing & Exterior Specialists · Lancashire & North West",
    headline: "Roof problems found, explained and fixed properly.",
    sub: "Free roof inspections with photo-backed reports from drone and ladder surveys. Clear, written quotes with no pressure — and a fast response when storms strike.",
    primaryCta: "Book Free Roof Inspection",
    secondaryCta: "Check My Roof Issue",
    points: [
      "Photo-backed drone & inspection reports",
      "No-pressure written quotes",
      "Storm damage rapid response"
    ]
  },

  /* ---- Trust strip ------------------------------------------------ */
  trust: [
    { icon: "shield", title: "Fully Insured", text: "Full public liability insurance on every job." },
    { icon: "doc", title: "Written Fixed Quotes", text: "Clear scope and price in writing before work starts." },
    { icon: "camera", title: "Photo Evidence", text: "Before, during and after photos of your roof." },
    { icon: "badge", title: "Workmanship Guarantee", text: "Our work is guaranteed in writing." }
  ],

  /* ---- Services (6) ----------------------------------------------- */
  services: [
    { icon: "pitched", title: "New Pitched Roofs", text: "Full re-roofs and new builds in slate, concrete or clay tile, with breathable membrane and proper ventilation." },
    { icon: "flat", title: "Flat Roofing — EPDM & GRP", text: "Seamless rubber (EPDM) and fibreglass (GRP) flat roofs for extensions, garages and dormers." },
    { icon: "storm", title: "Emergency Storm Repairs", text: "Slipped, cracked or missing tiles, leaks and wind damage made safe quickly after bad weather." },
    { icon: "chimney", title: "Chimney & Leadwork", text: "Lead flashing, chimney repointing, flaunching, capping and stack repairs to stop water getting in." },
    { icon: "gutter", title: "Fascias, Soffits & Guttering", text: "uPVC fascias, soffits, guttering and downpipes fitted or replaced, plus gutter cleaning and repairs." },
    { icon: "ridge", title: "Dry Ridge & Moss Prevention", text: "Mechanically fixed dry ridge and verge systems, moss removal and roof maintenance." }
  ],

  /* ---- Triage / estimator ---------------------------------------- */
  triage: {
    title: "Roof Issue Triage & Free Inspection Request",
    intro: "Tell us what's going on with your roof in under a minute. We'll recommend the right inspection and get back to you — your contact details are only asked at the end.",
    issues: [
      { id: "leak", label: "Active Leak", hint: "Water coming in, damp patches, drips", icon: "drop" },
      { id: "storm", label: "Storm Damage", hint: "Slipped or missing tiles after wind", icon: "wind" },
      { id: "new", label: "New Roof", hint: "Full re-roof or new build", icon: "pitched" },
      { id: "flat", label: "Flat Roof (EPDM / GRP)", hint: "Ponding, splits, tired felt", icon: "flat" },
      { id: "chimney", label: "Chimney & Leadwork", hint: "Flashing, stack, damp near chimney", icon: "chimney" },
      { id: "gutter", label: "Fascias & Guttering", hint: "Overflowing, sagging, rotten boards", icon: "gutter" }
    ],
    styles: [
      { id: "pitched-tile", label: "Pitched — tiled", icon: "pitched" },
      { id: "pitched-slate", label: "Pitched — slate", icon: "slate" },
      { id: "flat", label: "Flat roof", icon: "flat" },
      { id: "mixed", label: "Pitched with flat section", icon: "mixed" },
      { id: "unsure", label: "Not sure", icon: "help" }
    ],
    urgency: [
      { id: "emergency", label: "Emergency — water coming in now", hint: "We'll prioritise your request" },
      { id: "soon", label: "Soon — within the next few weeks", hint: "" },
      { id: "planning", label: "Planning ahead — getting quotes", hint: "" }
    ],
    recommendations: {
      leak: "For an active leak we recommend a leak-trace inspection. We'll check tiles, flashings and the roof space to find where water is getting in, then send photos and a written repair quote.",
      storm: "For storm damage we recommend a rapid damage survey. We'll check for slipped, cracked or missing tiles and ridge damage, make the roof safe where needed, and provide photo evidence.",
      new: "For a new roof we recommend a full roof survey and written fixed quote covering tiles or slates, membrane, battens, ridge and leadwork.",
      flat: "For a flat roof we recommend an inspection of the covering, falls and upstands, then advice on EPDM rubber or GRP fibreglass options with a written quote.",
      chimney: "For chimney and leadwork issues we recommend a close inspection of flashings, pointing and the stack, with photos showing exactly what's letting water in.",
      gutter: "For fascias and guttering we recommend a check of gutters, downpipes, fascias and soffits, with photos and options to repair or replace."
    }
  },

  /* ---- Process ---------------------------------------------------- */
  process: [
    { title: "Book your free inspection", text: "Call, WhatsApp or use the triage form. We arrange a time that suits you." },
    { title: "Inspect & photograph", text: "We survey the roof from ladder or drone and take photos of anything we find." },
    { title: "Written report & fixed quote", text: "You get a clear, photo-backed explanation and a written quote — no pressure." },
    { title: "Work & photo sign-off", text: "We complete the work, tidy up, and sign off with before and after photos and your guarantee." }
  ],

  /* ---- Projects (photos from assets/images) ------------------------ */
  projects: [
    { image: "/assets/images/slate-terraces-oxford.jpg", alt: "Victorian terraced houses with slate roofs and dormers", title: "Slate re-roof", place: "Lytham St Annes", tag: "New Pitched Roof", text: "Full strip and re-slate with new breathable membrane and dry ridge." },
    { image: "/assets/images/roofer-laying-slate.jpg", alt: "Roofer fitting slates on a pitched roof", title: "Flat roof replacement", place: "Blackpool", tag: "EPDM", text: "Old felt replaced with a single-piece EPDM rubber membrane." },
    { image: "/assets/images/slate-roofs-chimneys.jpg", alt: "Slate roofs with chimney stacks and dormer windows", title: "Chimney leadwork", place: "Poulton-le-Fylde", tag: "Chimney & Leadwork", text: "New lead flashing and repointed stack to cure damp in the bedroom." },
    { image: "/assets/images/slate-terraced-houses.jpg", alt: "Terraced houses with slate roofs, chimneys and guttering", title: "Fascias & guttering", place: "Cleveleys", tag: "Exterior", text: "Rotten timber fascias replaced with low-maintenance uPVC." },
    { image: "/assets/images/slate-roofs-chimneys.jpg", alt: "Pitched slate roofs and chimneys on a row of houses", title: "Storm damage repair", place: "Fleetwood", tag: "Emergency Repair", text: "Wind-lifted tiles re-fixed and ridge re-bedded after a winter storm." },
    { image: "/assets/images/slate-terraces-oxford.jpg", alt: "Terraced houses with pitched slate roofs", title: "Tiled roof & dry verge", place: "Preston", tag: "New Pitched Roof", text: "Concrete tile roof with mechanically fixed dry verge system." }
  ],

  /* ---- Reviews (example data) ------------------------------------ */
  reviews: {
    note: "Example reviews shown for template demonstration.",
    items: [
      { name: "Example Customer A", place: "Blackpool", text: "They sent photos of the problem before quoting, so I knew exactly what I was paying for. Tidy, polite and finished on time." },
      { name: "Example Customer B", place: "Lytham", text: "Came out quickly after the storm and made the roof safe the same day. Clear written quote with no pressure." },
      { name: "Example Customer C", place: "Fleetwood", text: "New flat roof on the extension — great finish and they showed us the before and after photos at the end." }
    ]
  },

  /* ---- Areas ------------------------------------------------------ */
  areas: {
    intro: "We cover roofing and exterior work across Lancashire and the North West, including:",
    towns: ["Blackpool", "Lytham St Annes", "Poulton-le-Fylde", "Cleveleys", "Thornton", "Fleetwood", "Kirkham", "Preston", "Lancaster", "Morecambe", "Chorley", "Southport"]
  },

  /* ---- FAQ -------------------------------------------------------- */
  faqs: [
    { q: "Is the roof inspection really free?", a: "Yes. We inspect your roof, take photos and explain what we find at no cost and with no obligation to go ahead." },
    { q: "Do I get photo evidence of the problem?", a: "Yes. We take photos during the inspection and before-and-after photos of the work, so you can see exactly what was done." },
    { q: "What should I do if my roof is leaking?", a: "Move valuables away from the drip, put a bucket underneath and avoid going into the loft if it's wet near electrics. Then call us — we'll advise on making it safe and arrange an inspection." },
    { q: "Do you repair storm damage?", a: "Yes. We deal with slipped, cracked or missing tiles, damaged ridge tiles and wind-lifted flashings, and we can provide photos for your records." },
    { q: "Which is better for a flat roof, EPDM or GRP?", a: "Both are long-lasting seamless systems. EPDM is a flexible rubber membrane; GRP is a hard fibreglass finish. We'll recommend the right one after inspecting your roof." },
    { q: "Are you insured?", a: "Yes, we carry full public liability insurance. Ask us for details with your quote." },
    { q: "Which areas do you cover?", a: "We cover Blackpool, the Fylde Coast and the wider Lancashire and North West area. Not sure if we cover you? Give us a call." }
  ],

  footer: {
    credit: "Template by WINJO Digital"
  }
};
