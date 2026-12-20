import { createApp } from "../src/app.js";
import { connectDB, disconnectDB } from "../src/config/db.js";
import { env } from "../src/config/env.js";
import { Event } from "../src/models/Event.js";
import { TrackingLink } from "../src/models/TrackingLink.js";
import { Visit } from "../src/models/Visit.js";

async function run() {
  await connectDB();
  const app = createApp();
  const server = app.listen(0);
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const health = await fetch(`${base}/health`).then((r) => r.json());
    console.log("HEALTH:", health.status);

    const projs = await fetch(`${base}/api/portfolio/projects`).then((r) => r.json());
    console.log("PROJECTS:", projs.count);

    const login = await fetch(`${base}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: env.admin.email, password: env.admin.password }),
    }).then((r) => r.json());
    console.log("ADMIN_LOGIN:", Boolean(login.token));

    const authHeaders = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${login.token}`,
    };

    const createdLink = await fetch(`${base}/api/admin/links`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        companyName: "Smoke Test Corp",
        slug: "smoke-test-corp",
        targetRole: "Senior Full Stack",
      }),
    }).then((r) => r.json());
    console.log("LINK_CREATED:", createdLink.link?.slug);

    const visit = await fetch(`${base}/api/track/visit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36",
      },
      body: JSON.stringify({ ref: "smoke-test-corp", landingPath: "/" }),
    }).then((r) => r.json());
    console.log("VISIT_TRACKED:", visit.companyName, Boolean(visit.sessionId));

    const companies = await fetch(`${base}/api/admin/companies`, { headers: authHeaders }).then((r) => r.json());
    console.log("COMPANY_INSIGHTS:", companies.count, companies.companies?.[0]?.companyName);

    const cvRes = await fetch(`${base}/api/portfolio/cv?sessionId=${visit.sessionId}&ref=smoke-test-corp`);
    console.log("CV_DOWNLOAD:", cvRes.status, cvRes.headers.get("content-type"));

    const overview = await fetch(`${base}/api/admin/overview`, { headers: authHeaders }).then((r) => r.json());
    console.log("OVERVIEW_KPIS:", JSON.stringify(overview.kpis));

    await Visit.deleteOne({ sessionId: visit.sessionId });
    await Event.deleteMany({ companySlug: "smoke-test-corp" });
    await TrackingLink.deleteOne({ slug: "smoke-test-corp" });
    console.log("CLEANUP: done");
  } finally {
    server.close();
    await disconnectDB();
  }
}

run().catch((err) => {
  console.error("SMOKE TEST FAILED:", err);
  process.exit(1);
});
