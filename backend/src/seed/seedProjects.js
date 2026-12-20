import { connectDB, disconnectDB } from "../config/db.js";
import { Project } from "../models/Project.js";

const projectsSeed = [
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
      { label: "API & Admin Controllers", value: "74" },
      { label: "User Roles", value: "6" },
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.IO", "EJS", "Paymob", "FCM"],
    featured: true,
    order: 1,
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
      "Dual-region ride-hailing platform serving Egypt (EGP/KM) and the United States (USD/Miles) with dynamic surge pricing, Stripe pre-authorization & Connect payouts, Paymob checkout, Checkr driver background checks, and Twilio masked calling.",
    highlights: [
      "Implemented US Stripe card pre-authorization at booking with post-trip final fare & delta capture plus idempotent webhook processing.",
      "Built a multi-stage dynamic fare & 1-minute city surge engine strictly isolating KM/EGP and Miles/USD.",
      "Automated US driver background checks via Checkr hosted invitations and webhook status mapping.",
      "Integrated Twilio masked voice calling and real-time /admin live operations map with country rooms.",
    ],
    metrics: [
      { label: "Mongoose Models", value: "43" },
      { label: "Admin Views", value: "86" },
      { label: "Integrations", value: "17" },
      { label: "Markets", value: "EG & US" },
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.IO", "Stripe Connect", "Paymob", "Checkr", "Twilio"],
    featured: true,
    order: 2,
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
      "Multi-tenant SaaS POS & retail ERP platform isolating inventory, invoices, cashbox shifts, and financial ledgers per company and branch, with device-bound signed offline licensing for Flutter mobile & desktop cashiers.",
    highlights: [
      "Enforced strict multi-tenant & branch-level data isolation across 45 relational Sequelize models.",
      "Designed hybrid Online/Offline signed device licensing with branch catalog bootstrap for offline cashiers.",
      "Built 9 financial & inventory reporting modules with PDF invoices, barcode labels, and Excel bulk import/export.",
      "Verified core workflows with 22 automated test suites (14 unit + 8 integration tests) in Vitest & Supertest.",
    ],
    metrics: [
      { label: "Sequelize Models", value: "45" },
      { label: "Route Modules", value: "60" },
      { label: "Test Suites", value: "22" },
      { label: "Report Modules", value: "9" },
    ],
    techStack: ["Node.js", "MySQL", "Sequelize", "Redis", "Socket.IO", "EJS", "Paymob", "Vitest", "Supertest"],
    featured: true,
    order: 3,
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
      "Enterprise Modular Monolith OTA platform aggregating live Flights (Duffel, Sabre, Ignav), Hotels (Hotelbeds, Expedia, Nuitee), and Tours/Activities (Viator, Musement + Direct Supplier Portal) with unified canonical APIs.",
    highlights: [
      "Contributed to parallel multi-provider flight search normalizing Duffel, Sabre, and Ignav offers into a unified schema.",
      "Supported pre-checkout fare revalidation, interactive seat maps, and a manual review queue for edge-case bookings.",
      "Integrated multi-currency Money value objects, Stripe & Paymob payment sagas, and Redis Horizon queues.",
      "Backed by 208 automated Pest/PHPUnit tests and PHPStan Level 5 static analysis.",
    ],
    metrics: [
      { label: "Domain Modules", value: "12" },
      { label: "Automated Tests", value: "208" },
      { label: "Providers", value: "10+" },
      { label: "Eloquent Models", value: "99" },
    ],
    techStack: ["PHP 8.4", "Laravel 13", "PostgreSQL", "Redis", "Stripe", "Paymob", "Horizon", "Pest"],
    featured: true,
    order: 4,
  },
  {
    slug: "spring",
    title: "Spring",
    subtitle: "Real-Time Sequential Ride Dispatch Platform",
    company: "Nofal SEO",
    year: "2025",
    role: "Full Stack Developer (Backend & Admin Dashboard)",
    category: "Mobility",
    summary:
      "Real-time ride-hailing backend featuring sequential time-limited driver offers, reconnect state reconciliation, Redis geospatial GPS throttling, and a dual-provider push notification failover router.",
    highlights: [
      "Built a sequential trip offer queue with Redis TTL sets and automatic reconnect state resync for drivers.",
      "Architected a dual push notification router (Firebase FCM + OneSignal) with automatic failover.",
      "Throttled MongoDB GPS writes to 500m movement thresholds plus periodic batch syncing from Redis Geo.",
      "Delivered 15 mobile API modules with 55+ validated endpoints and 11 admin analytics reports.",
    ],
    metrics: [
      { label: "API Endpoints", value: "55+" },
      { label: "Data Models", value: "37" },
      { label: "Admin Reports", value: "11" },
      { label: "Socket Events", value: "15+" },
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.IO", "Paymob", "FCM", "OneSignal"],
    featured: true,
    order: 5,
  },
  {
    slug: "seda",
    title: "Seda",
    subtitle: "Geofenced Ride-Hailing & Mobility Platform",
    company: "Nofal SEO",
    year: "2025",
    role: "Full Stack Developer (Backend & Admin Dashboard)",
    category: "Mobility",
    summary:
      "Egyptian market ride-hailing platform with polygon city geofencing, Google Routes API v2 ETA calculation, automated Haversine arrival detection, dynamic peak pricing, and automated driver/platform profit splitting.",
    highlights: [
      "Validated service zones via MongoDB $geoIntersects polygons and nearby drivers via $geoNear pipelines.",
      "Integrated Google Routes API v2 for accurate driving distance/ETA and 50m Haversine auto-arrival triggers.",
      "Restored promo coupon eligibility automatically on trip cancellations and split completed fares cleanly.",
      "Secured Paymob Unified Checkout with HMAC-SHA512 webhook verification and batched auto-cancel jobs.",
    ],
    metrics: [
      { label: "Mongoose Models", value: "34+" },
      { label: "API Modules", value: "15+" },
      { label: "Admin Modules", value: "22+" },
      { label: "Geo Radius", value: "30 km" },
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.IO", "Google Routes API", "Paymob", "FCM"],
    featured: true,
    order: 6,
  },
  {
    slug: "thawab",
    title: "Thawab",
    subtitle: "Hyper-Local Charity & Islamic Devotional Platform",
    company: "Nofal SEO",
    year: "2025",
    role: "Full Stack Developer (Backend & Admin Dashboard)",
    category: "Charity / Social",
    summary:
      "Community-driven charity & devotional platform pairing MongoDB 2dsphere geo-targeted case alerts with bilingual Azkar, a digital Sebha counter, gamified leaderboards, deep linking, and 40+ RBAC permissions.",
    highlights: [
      "Used MongoDB 2dsphere $near queries to notify nearby users automatically in Arabic or English upon case approval.",
      "Enforced 40+ granular page and action permissions across 10 RBAC admin dashboard modules.",
      "Built daily/weekly/all-time Sebha leaderboards via MongoDB aggregation pipelines.",
      "Configured iOS Universal Links, Android App Links, and dynamic Open Graph case sharing pages.",
    ],
    metrics: [
      { label: "RBAC Permissions", value: "40+" },
      { label: "Admin Modules", value: "10" },
      { label: "Core Collections", value: "16" },
      { label: "Localization", value: "AR / EN" },
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Firebase FCM", "EJS", "Google Maps", "i18n"],
    featured: true,
    order: 7,
  },
];

async function seed() {
  await connectDB();

  for (const proj of projectsSeed) {
    await Project.findOneAndUpdate({ slug: proj.slug }, { $set: proj }, { upsert: true, new: true });
  }

  console.info(`[Seed] Upserted ${projectsSeed.length} portfolio projects successfully.`);
  await disconnectDB();
}

seed().catch(async (err) => {
  console.error("[Seed] Failed:", err);
  await disconnectDB();
  process.exit(1);
});
