// app/sitemap.ts
// Dynamic sitemap — covers all static pages + every active service slug.
// Next.js serves this at /sitemap.xml automatically.
// NEXT_PUBLIC_SITE_URL=https://premasse.co.zw

import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://premasse.net").replace(/\/+$/, "");

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Never fail the build/deploy if the database is briefly unreachable —
  // serve the static pages and pick up service pages on the next revalidate.
  let services: { slug: string; updatedAt: Date }[] = [];
  try {
    services = await prisma.service.findMany({
      where:  { isActive: true },
      select: { slug: true, updatedAt: true },
    });
  } catch (err) {
    console.error("[sitemap] Failed to load services:", err);
  }

  const staticPages: MetadataRoute.Sitemap = [
    {
      url:             `${SITE_URL}`,
      lastModified:    new Date(),
      changeFrequency: "weekly",
      priority:        1.0,
    },
    {
      url:             `${SITE_URL}/services`,
      lastModified:    new Date(),
      changeFrequency: "weekly",
      priority:        0.9,
    },
    {
      url:             `${SITE_URL}/stock-taking`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.9,
    },
    {
      url:             `${SITE_URL}/about`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.7,
    },
    {
      url:             `${SITE_URL}/contact`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.7,
    },
    {
      url:             `${SITE_URL}/request`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url:             `${SITE_URL}/services/${s.slug}`,
    lastModified:    s.updatedAt,
    changeFrequency: "monthly" as const,
    priority:        0.85,
  }));

  return [...staticPages, ...servicePages];
}