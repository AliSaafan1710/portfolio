export const PROFILE = {
  brandInitials: "AS",
  name: "Ali Saafan",
  fullName: "Ali Bahaa Ali Saafan",
  title: "Full Stack Developer.",
  location: "Cairo, Egypt",
  email: "saafanali07@gmail.com",
  phone: "+20 101 870 7520",
  availableText: "AVAILABLE FOR WORK",
  heroSubtitle:
    "I'm Ali Saafan, a developer based in Cairo. I build real-time APIs and dashboards for mobility, delivery and retail.",
  aboutBio:
    "Full Stack Developer building React dashboards and Node.js APIs for mobility, delivery, and retail applications. Experienced in designing real-time dispatch systems, integrating multi-region payment gateways (Stripe & Paymob), and building high-throughput operations tools alongside Flutter engineers and UI/UX designers.",
  socials: {
    github: "https://github.com/AliSaafan1710",
    linkedin: "https://www.linkedin.com/in/ali-saafan",
    email: "mailto:saafanali07@gmail.com",
    whatsapp: "https://wa.me/201018707520",
  },
};

export const CORE_STACK = [
  { name: "Node.js", id: "nodejs" },
  { name: "React", id: "react" },
  { name: "MongoDB", id: "mongodb" },
  { name: "Redis", id: "redis" },
  { name: "Socket.IO", id: "socketio" },
];

export const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "Nofal SEO",
    period: "October 2025 – Present",
    location: "Cairo, Egypt",
    current: true,
    bullets: [
      "Led backend development for multi-region ride-hailing and delivery apps using Node.js, Express.js, MongoDB, Redis, and Socket.IO.",
      "Designed REST APIs for mobile booking, order management, and load-balanced driver dispatch in collaboration with Flutter developers and UI/UX designers.",
      "Built EJS operations dashboards for admins and vendors to monitor live trips, manage fleets, and reconcile financial settlements.",
      "Implemented live GPS tracking, in-trip chat, and Redis distributed locks to eliminate double-assignment race conditions.",
      "Integrated Stripe (US pre-auth & Connect), Paymob (Egypt HMAC-SHA512), Checkr background checks (Maryland), Twilio masked calling, and SMS Misr.",
    ],
    tags: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.IO", "Stripe", "Paymob", "Checkr"],
  },
  {
    role: "Full Stack MERN Developer",
    company: "Meta Codex",
    period: "May 2025 – September 2025",
    location: "Cairo, Egypt",
    current: false,
    bullets: [
      "Built reusable React.js dashboard components and managed shared application state with Redux Toolkit.",
      "Designed REST APIs and data models across relational and document databases and integrated them with responsive web interfaces.",
      "Built admin screens for user management, operational reporting, and live analytics.",
      "Improved production performance by profiling bottlenecks, debugging live incidents, and supporting releases.",
    ],
    tags: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
];

export const EDUCATION_AND_INTERNSHIPS = [
  {
    type: "Education",
    title: "B.Sc. in Computer Science",
    org: "Menoufia University, Faculty of Science",
    period: "2019 – 2022",
    detail: "Grade: Good — Foundations in Algorithms, Data Structures, OOP, and Software Engineering.",
  },
  {
    type: "Internship",
    title: "Front-End & Cross-Platform Development",
    org: "Information Technology Institute (ITI)",
    period: "Nov 2024 – Apr 2025",
    detail: "Intensive hands-on program covering React, Next.js, React Native, Flutter, Node.js, Firebase, and MongoDB.",
  },
  {
    type: "Internship",
    title: ".NET Full-Stack Development",
    org: "Creativa",
    period: "2021 – 2022",
    detail: "Built web applications using .NET Core MVC, SQL Server, Entity Framework, and LINQ.",
  },
];

export const SKILL_GROUPS = [
  {
    label: "Back-End & Architecture",
    items: ["Node.js", "Express.js", "REST APIs", "JWT & RBAC", "PHP", "Laravel", "Multi-Tenant SaaS", "Distributed Locking"],
  },
  {
    label: "Front-End & Mobile",
    items: ["React.js", "Next.js", "Redux Toolkit", "TypeScript", "JavaScript", "Tailwind CSS", "EJS", "React Native", "Flutter"],
  },
  {
    label: "Databases & Caching",
    items: ["MongoDB", "Redis Geospatial", "MySQL", "Sequelize", "PostgreSQL", "SQL Server"],
  },
  {
    label: "Real-Time & Integrations",
    items: ["Socket.IO", "Stripe & Connect", "Paymob", "Checkr", "Twilio", "SMS Misr", "Google Maps", "Firebase FCM"],
  },
  {
    label: "Testing & Tooling",
    items: ["Vitest", "Supertest", "Pest / PHPUnit", "Postman", "Git & GitHub", "Docker"],
  },
];

export const FEATURED_PROJECT_ORDER = ["spring", "doghri", "gold-pos"];

export const PROJECT_COVERS_MAP = {
  spring: "/projects/covers/spring.jpg",
  doghri: "/projects/covers/doghri.jpg",
  "gold-pos": "/projects/covers/gold-pos.jpg",
  moviq: "/projects/covers/moviq.jpg",
  "hawa-travel": "/projects/covers/hawa-travel.jpg",
  seda: "/projects/covers/seda.jpg",
  thawab: "/projects/covers/thawab.svg",
};

export const PROJECT_CARD_OVERRIDES = {
  spring: {
    shortDesc: "Built real-time ride dispatch with timed driver offers and trip recovery.",
    cardTags: ["Node.js", "Redis", "Socket.IO"],
  },
  doghri: {
    shortDesc: "Grouped orders by address and ranked couriers by distance and workload.",
    cardTags: ["Node.js", "MongoDB", "Redis"],
  },
  "gold-pos": {
    shortDesc: "Built a retail platform with branch-level inventory and offline checkout.",
    cardTags: ["Node.js", "MySQL", "Sequelize"],
  },
  moviq: {
    shortDesc: "Multi-region ride payments with Stripe pre-auth, Paymob, and Checkr KYC.",
    cardTags: ["Node.js", "Stripe", "Redis"],
  },
  "hawa-travel": {
    shortDesc: "Parallel flight, hotel, and activity aggregation across 10+ global suppliers.",
    cardTags: ["Laravel", "PostgreSQL", "Redis"],
  },
  seda: {
    shortDesc: "Geofenced ride-hailing with dynamic peak pricing and automated profit splits.",
    cardTags: ["Node.js", "MongoDB", "Socket.IO"],
  },
  thawab: {
    shortDesc: "Location-based charity alerts with MongoDB 2dsphere and 40+ RBAC roles.",
    cardTags: ["Node.js", "MongoDB", "FCM"],
  },
};

export const PROJECT_CASE_STUDIES = {
  spring: {
    eyebrow: "RIDE-HAILING PLATFORM",
    heroPitch: "I built the dispatch API and admin dashboard for a ride-hailing platform.",
    heroTags: ["Node.js", "MongoDB", "Redis", "Socket.IO"],
    heroStats: [
      { value: "15", label: "API modules" },
      { value: "55+", label: "Validated endpoints" },
    ],
    howItWorksTitle: "How dispatch works",
    howItWorksSteps: [
      {
        icon: "target",
        title: "Find nearby drivers",
        desc: "Redis tracks live driver locations to find nearby candidates.",
      },
      {
        icon: "clock",
        title: "Send timed offers",
        desc: "Drivers receive offers one at a time. If an offer expires, the next driver gets a turn.",
      },
      {
        icon: "refresh",
        title: "Restore the trip",
        desc: "When a driver reconnects, the app restores the active offer or trip.",
      },
    ],
    challenges: [
      {
        challenge: "High-frequency GPS writes overloading MongoDB",
        solution:
          "Streamed live GPS pings into Redis Geospatial (GEOADD/GEODIST) and persisted to MongoDB only after 500m of movement plus a 2-minute batch sync.",
      },
      {
        challenge: "Competing drivers accepting the same ride simultaneously",
        solution:
          "Enforced atomic Redis distributed locks (SET NX EX) on trip acceptance so strictly one driver acquires any trip.",
      },
      {
        challenge: "Dropped push notifications during provider outages",
        solution:
          "Built a dual-provider push notification router (Firebase FCM + OneSignal) with automatic failover and admin-configurable routing modes.",
      },
    ],
  },
  doghri: {
    eyebrow: "MULTI-VERTICAL SUPER-APP",
    heroPitch: "I engineered the backend and multi-panel dashboards for delivery and ride-hailing.",
    heroTags: ["Node.js", "MongoDB", "Redis", "Socket.IO"],
    heroStats: [
      { value: "68", label: "Data models" },
      { value: "196", label: "Dashboard views" },
    ],
    howItWorksTitle: "How smart delivery works",
    howItWorksSteps: [
      {
        icon: "layers",
        title: "Merge nearby orders",
        desc: "Detects multiple orders heading to the same drop-off address and batches them into one courier route.",
      },
      {
        icon: "target",
        title: "Rank couriers fairly",
        desc: "Dispatches orders by combining live proximity with the lowest daily workload per courier.",
      },
      {
        icon: "shield",
        title: "Settle payouts safely",
        desc: "Distributes restaurant, grocery, and beauty vendor revenues with idempotent wallet ledgers.",
      },
    ],
    challenges: [
      {
        challenge: "Duplicate vendor payouts on retried payment webhooks",
        solution:
          "Added idempotency checks against WalletTransaction records and Paymob HMAC-SHA512 signature verification.",
      },
      {
        challenge: "MongoDB write locks during peak auto-cancellation",
        solution:
          "Built a throttled batched auto-cancellation worker with configurable batch sizes and inter-batch delays.",
      },
    ],
  },
  "gold-pos": {
    eyebrow: "MULTI-TENANT SAAS POS",
    heroPitch: "I built a multi-tenant retail ERP with branch isolation and offline cashier licensing.",
    heroTags: ["Node.js", "MySQL", "Sequelize", "Redis"],
    heroStats: [
      { value: "45", label: "Sequelize models" },
      { value: "22", label: "Automated test suites" },
    ],
    howItWorksTitle: "How offline POS works",
    howItWorksSteps: [
      {
        icon: "shield",
        title: "Bind device license",
        desc: "Activates each cashier terminal against a unique device ID with signed entitlement tokens.",
      },
      {
        icon: "layers",
        title: "Bootstrap branch catalog",
        desc: "Syncs isolated branch products, units, customers, and suppliers for full offline checkout.",
      },
      {
        icon: "refresh",
        title: "Reconcile shifts & stock",
        desc: "Tracks cashier shifts, stock movements, PDF invoices, and sale edit logs cleanly per branch.",
      },
    ],
    challenges: [
      {
        challenge: "Preventing cross-company or cross-branch data leakage",
        solution:
          "Enforced strict tenantIsolation and branch-level middleware across all 60 route modules and 45 relational models.",
      },
      {
        challenge: "Keeping cashiers operational during internet outages",
        solution:
          "Designed a hybrid Online/Offline signed licensing protocol with grace periods and deterministic Vitest/Supertest coverage.",
      },
    ],
  },
  moviq: {
    eyebrow: "MULTI-REGION MOBILITY",
    heroPitch: "I architected dual-region ride payments, surge pricing, and US compliance checks.",
    heroTags: ["Node.js", "Stripe Connect", "Paymob", "Redis"],
    heroStats: [
      { value: "43", label: "Mongoose models" },
      { value: "17", label: "Third-party services" },
    ],
    howItWorksTitle: "How multi-region rides work",
    howItWorksSteps: [
      {
        icon: "shield",
        title: "Pre-authorize US cards",
        desc: "Holds estimated fare via Stripe at booking and captures exact final fare plus delta after drop-off.",
      },
      {
        icon: "clock",
        title: "Compute live city surge",
        desc: "A 1-minute demand/supply cron adjusts regional pricing in USD/Miles (US) and EGP/KM (Egypt).",
      },
      {
        icon: "target",
        title: "Verify & protect users",
        desc: "Automates Checkr driver background checks and Twilio masked phone calls without exposing numbers.",
      },
    ],
    challenges: [
      {
        challenge: "Eliminating duplicate charges across Stripe & Paymob webhooks",
        solution:
          "Built raw-body signature verification backed by ProcessedProviderEvent and IdempotentOperation ledgers.",
      },
      {
        challenge: "Keeping KM/EGP and Miles/USD pricing strictly isolated",
        solution:
          "Separated regional unit pipelines and gateway fee rules so cash/wallet rides never incur card fees.",
      },
    ],
  },
  "hawa-travel": {
    eyebrow: "ONLINE TRAVEL AGENCY (OTA)",
    heroPitch: "I contributed to parallel flight search, fare revalidation, and multi-supplier booking APIs.",
    heroTags: ["Laravel 13", "PostgreSQL", "Redis", "Stripe"],
    heroStats: [
      { value: "12", label: "Domain modules" },
      { value: "208", label: "Automated tests" },
    ],
    howItWorksTitle: "How travel aggregation works",
    howItWorksSteps: [
      {
        icon: "layers",
        title: "Aggregate live suppliers",
        desc: "Searches Duffel, Sabre, and Ignav in parallel and normalizes offers into a single canonical schema.",
      },
      {
        icon: "clock",
        title: "Revalidate before checkout",
        desc: "Re-prices selected fares and seat maps in real time before executing payment sagas.",
      },
      {
        icon: "shield",
        title: "Protect edge-case bookings",
        desc: "Routes failed or async supplier confirmations into a structured manual review queue for operations.",
      },
    ],
    challenges: [
      {
        challenge: "Normalizing inconsistent payloads from 10+ travel suppliers",
        solution:
          "Applied Adapter & Strategy patterns with canonical DTOs and minor-unit Money value objects for 2- and 3-decimal currencies.",
      },
    ],
  },
  seda: {
    eyebrow: "RIDE-HAILING PLATFORM",
    heroPitch: "I built geofenced ride matching, dynamic peak pricing, and automated earnings splits.",
    heroTags: ["Node.js", "MongoDB", "Socket.IO", "Paymob"],
    heroStats: [
      { value: "34+", label: "Mongoose models" },
      { value: "22+", label: "Admin modules" },
    ],
    howItWorksTitle: "How geofenced matching works",
    howItWorksSteps: [
      {
        icon: "target",
        title: "Validate city polygons",
        desc: "Checks pickup coordinates with MongoDB $geoIntersects and calculates ETA via Google Routes API v2.",
      },
      {
        icon: "clock",
        title: "Auto-detect arrival",
        desc: "Uses Haversine 50m geofence triggers to mark driver arrival and destination reached automatically.",
      },
      {
        icon: "refresh",
        title: "Split fares & restore coupons",
        desc: "Splits completed fares between drivers and platform, and restores promo coupons on cancellations.",
      },
    ],
    challenges: [
      {
        challenge: "Preventing double-booked drivers under high concurrency",
        solution:
          "Secured ride acceptance with Redis distributed locks (SET NX EX 10) and Redis Geo path caching.",
      },
    ],
  },
  thawab: {
    eyebrow: "LOCATION-BASED CHARITY",
    heroPitch: "I built geo-targeted charity alerts, bilingual Azkar/Sebha, and granular RBAC dashboards.",
    heroTags: ["Node.js", "MongoDB", "Firebase FCM", "EJS"],
    heroStats: [
      { value: "40+", label: "RBAC permissions" },
      { value: "10", label: "Admin modules" },
    ],
    howItWorksTitle: "How geo-charity works",
    howItWorksSteps: [
      {
        icon: "shield",
        title: "Vet & approve cases",
        desc: "Admins review submitted charitable cases with photos, videos, and target funding amounts.",
      },
      {
        icon: "target",
        title: "Notify nearby users",
        desc: "MongoDB 2dsphere $near queries trigger bilingual Arabic/English FCM alerts within a set radius.",
      },
      {
        icon: "layers",
        title: "Cap & track donations",
        desc: "Prevents overfunding, tracks live funding progress, and powers deep-linked Open Graph share pages.",
      },
    ],
    challenges: [
      {
        challenge: "Sending localized push alerts across Android, iOS, and Web",
        solution:
          "Built a multi-device FCM service resolving each recipient's saved locale and purging tokens when users are blocked.",
      },
    ],
  },
};

export const PROJECT_GALLERY_MAP = {
  doghri: [
    "/projects/doghri-dash-livemap.jpg",
    "/projects/doghri-dash-orders.jpg",
    "/projects/doghri-dash-stores.png",
    "/projects/doghri-dash-store-analytics.jpg",
    "/projects/doghri-dash-catalog-restaurant.jpg",
    "/projects/doghri-dash-catalog-pharmacy.jpg",
    "/projects/doghri-dash-catalog-grocery.jpg",
    "/projects/doghri-home.png",
    "/projects/doghri-orders.png",
    "/projects/doghri-delivery-details.png",
    "/projects/doghri-cart.png",
    "/projects/doghri-menu.png",
  ],
  moviq: [
    "/projects/moviq-dashboard-ops.jpg",
    "/projects/moviq-dashboard-livemap.jpg",
    "/projects/moviq-driver-on-way.webp",
    "/projects/moviq-finding-ride.webp",
    "/projects/moviq-notifications.webp",
    "/projects/moviq-new-ride-offer.webp",
    "/projects/moviq-live-navigation.webp",
    "/projects/moviq-go-online.webp",
    "/projects/moviq-start-trip.webp",
    "/projects/moviq-trip-complete.webp",
    "/projects/moviq-set-route.webp",
    "/projects/moviq-rate-ride.webp",
  ],
  "hawa-travel": [
    "/projects/hawa-flights-home.png",
    "/projects/hawa-flight-results.png",
    "/projects/hawa-hotels-home.png",
    "/projects/hawa-hotel-results.png",
    "/projects/hawa-tours-home.png",
  ],
  spring: [
    "/projects/spring-driver-assigned.webp",
    "/projects/spring-booking-options.webp",
    "/projects/spring-payment-methods.webp",
    "/projects/spring-in-trip-chat.webp",
    "/projects/spring-trip-completed.webp",
    "/projects/spring-rate-trip.webp",
    "/projects/spring-trip-history.webp",
    "/projects/spring-drawer-menu.webp",
    "/projects/spring-support.webp",
    "/projects/spring-welcome.webp",
    "/projects/spring-login.webp",
  ],
  seda: [
    "/projects/seda-route-map.webp",
    "/projects/seda-driver-online.webp",
    "/projects/seda-in-trip-chat.webp",
    "/projects/seda-active-trip.webp",
    "/projects/seda-ride-offer.webp",
    "/projects/seda-trip-history.webp",
    "/projects/seda-driver-menu.webp",
    "/projects/seda-terms.webp",
    "/projects/seda-welcome.webp",
    "/projects/seda-splash.webp",
  ],
  thawab: [
    "/projects/thawab-home.webp",
    "/projects/thawab-splash.webp",
    "/projects/thawab-onboarding-1.webp",
    "/projects/thawab-onboarding-2.webp",
    "/projects/thawab-ibadat.webp",
    "/projects/thawab-azkar.webp",
    "/projects/thawab-add-case.webp",
    "/projects/thawab-quran.webp",
  ],
};

// Local fallback projects in case the frontend is opened without the backend running
export const FALLBACK_PROJECTS = [
  {
    slug: "doghri",
    title: "Doghri",
    subtitle: "Multi-Vertical Delivery & Ride-Hailing Super-App",
    company: "Nofal SEO",
    year: "2025",
    role: "Full Stack Developer (Backend & Operations Dashboards)",
    category: "Delivery",
    summary:
      "Production-grade on-demand super-app unifying ride-hailing and 3 delivery verticals (Restaurants, Groceries, Beauty Brands) across mobile REST APIs, real-time Socket.IO channels, and multi-panel vendor/admin dashboards.",
    highlights: [
      "Built smart multi-stop order merging to group same-address orders into one courier route with fair load-balanced dispatching.",
      "Eliminated driver assignment race conditions using Redis atomic distributed locks (SET NX EX).",
      "Reduced MongoDB write overhead via hybrid Redis Geospatial (GEOADD/GEODIST) + 500m threshold sync.",
      "Engineered idempotent multi-party revenue payouts and Paymob HMAC-SHA512 verified checkout.",
    ],
    metrics: [
      { label: "Data Models", value: "68" },
      { label: "Dashboard Views", value: "196" },
      { label: "Controllers", value: "74" },
      { label: "User Roles", value: "6" },
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.IO", "EJS", "Paymob"],
    featured: true,
    viewsCount: 0,
    likesCount: 0,
  },
  {
    slug: "moviq",
    title: "MOVIQ (Velo Riders)",
    subtitle: "Multi-Region Ride-Hailing Platform (Egypt & USA)",
    company: "Nofal SEO",
    year: "2025",
    role: "Full Stack Developer (Backend, Payments & Compliance)",
    category: "Mobility",
    summary:
      "Dual-region ride-hailing platform serving Egypt (EGP/KM) and the United States (USD/Miles) with dynamic surge pricing, Stripe pre-authorization & Connect payouts, Paymob checkout, Checkr background checks, and Twilio masked calling.",
    highlights: [
      "Implemented US Stripe card pre-authorization at booking with post-trip final fare & delta capture plus idempotent webhooks.",
      "Built a multi-stage dynamic fare & 1-minute city surge engine strictly isolating KM/EGP and Miles/USD.",
      "Automated US driver background checks via Checkr hosted invitations and webhook status mapping.",
    ],
    metrics: [
      { label: "Models", value: "43" },
      { label: "Admin Views", value: "86" },
      { label: "Integrations", value: "17" },
      { label: "Markets", value: "EG & US" },
    ],
    techStack: ["Node.js", "MongoDB", "Redis", "Socket.IO", "Stripe Connect", "Paymob", "Checkr", "Twilio"],
    featured: true,
    viewsCount: 0,
    likesCount: 0,
  },
  {
    slug: "gold-pos",
    title: "Gold POS",
    subtitle: "Multi-Tenant SaaS Retail & Offline-First POS ERP",
    company: "Nofal SEO",
    year: "2025",
    role: "Full Stack Developer (Backend, Merchant Portal & Licensing)",
    category: "Retail / POS",
    summary:
      "Multi-tenant SaaS POS & retail ERP platform isolating inventory, invoices, cashbox shifts, and financial ledgers per company and branch, with device-bound signed offline licensing for Flutter cashiers.",
    highlights: [
      "Enforced strict multi-tenant & branch-level data isolation across 45 relational Sequelize models.",
      "Designed hybrid Online/Offline signed device licensing with branch catalog bootstrap for offline cashiers.",
      "Verified core workflows with 22 automated test suites (14 unit + 8 integration tests) in Vitest & Supertest.",
    ],
    metrics: [
      { label: "Models", value: "45" },
      { label: "Routes", value: "60" },
      { label: "Test Suites", value: "22" },
      { label: "Reports", value: "9" },
    ],
    techStack: ["Node.js", "MySQL", "Sequelize", "Redis", "Socket.IO", "EJS", "Vitest", "Supertest"],
    featured: true,
    viewsCount: 0,
    likesCount: 0,
  },
  {
    slug: "hawa-travel",
    title: "Hawa Travel",
    subtitle: "Multi-Vertical Online Travel Agency (Flights, Hotels & Activities)",
    company: "Nofal SEO",
    year: "2025",
    role: "Full Stack Developer (Travel Booking APIs)",
    category: "Travel / OTA",
    summary:
      "Enterprise Modular Monolith OTA platform aggregating live Flights (Duffel, Sabre, Ignav), Hotels (Hotelbeds, Expedia, Nuitee), and Tours/Activities with unified canonical APIs.",
    highlights: [
      "Contributed to parallel multi-provider flight search normalizing Duffel, Sabre, and Ignav offers into a unified schema.",
      "Supported pre-checkout fare revalidation, interactive seat maps, and a manual review queue.",
      "Backed by 208 automated Pest/PHPUnit tests and PHPStan Level 5 static analysis.",
    ],
    metrics: [
      { label: "Modules", value: "12" },
      { label: "Tests", value: "208" },
      { label: "Providers", value: "10+" },
      { label: "Models", value: "99" },
    ],
    techStack: ["PHP 8.4", "Laravel 13", "PostgreSQL", "Redis", "Stripe", "Paymob"],
    featured: true,
    viewsCount: 0,
    likesCount: 0,
  },
];
