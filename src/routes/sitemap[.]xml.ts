import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { SERVICES } from "@/lib/services-data";
import { CAREGIVER_LANDINGS } from "@/lib/caregiver-landing-data";

// TODO: replace with your project URL once a project name or custom domain is set.
const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: { path: string; priority?: string; changefreq?: string }[] = [
          { path: "/", priority: "1.0", changefreq: "weekly" },
          { path: "/about", priority: "0.8", changefreq: "monthly" },
          { path: "/services", priority: "0.9", changefreq: "weekly" },
          { path: "/careers", priority: "0.8", changefreq: "monthly" },
          { path: "/pricing", priority: "0.9", changefreq: "weekly" },
          { path: "/book", priority: "0.9", changefreq: "monthly" },
          { path: "/track", priority: "0.5", changefreq: "monthly" },
          { path: "/join-as-provider", priority: "0.7", changefreq: "monthly" },
          { path: "/contact", priority: "0.7", changefreq: "monthly" },
          { path: "/faq", priority: "0.7", changefreq: "monthly" },
          { path: "/privacy", priority: "0.3", changefreq: "yearly" },
          { path: "/terms", priority: "0.3", changefreq: "yearly" },
        ];
        for (const l of CAREGIVER_LANDINGS) {
          entries.push({ path: `/${l.slug}`, priority: "0.95", changefreq: "weekly" });
        }
        for (const s of SERVICES) {
          entries.push({ path: `/services/${s.slug}`, priority: "0.85", changefreq: "weekly" });
          for (const sub of s.subs) {
            entries.push({ path: `/services/${s.slug}/${sub.slug}`, priority: "0.75", changefreq: "monthly" });
          }
        }
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...entries.map((e) => `  <url><loc>${BASE_URL}${e.path}</loc><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`),
          `</urlset>`,
        ].join("\n");
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
