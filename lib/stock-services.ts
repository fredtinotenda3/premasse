// lib/stock-services.ts
// Stock-taking services, shared by the homepage pillar and /stock-taking.
// Slugs must match the Service rows in the database (see prisma/seed.ts).

export type StockAudience = "auditors" | "warehouses" | "retail";

export const STOCK_SERVICES: { name: string; slug: string; audience: StockAudience }[] = [
  { name: "Physical Stock Counting",                  slug: "physical-stock-counting",        audience: "warehouses" },
  { name: "Stock Reconciliation",                     slug: "stock-reconciliation",           audience: "warehouses" },
  { name: "Stock Variance Investigation",             slug: "stock-variance-investigation",   audience: "warehouses" },
  { name: "Warehouse Stock Audits",                   slug: "warehouse-stock-audits",         audience: "warehouses" },
  { name: "Retail Store Stock Counts",                slug: "retail-store-stock-counts",      audience: "retail" },
  { name: "Inventory Control Assessments",            slug: "inventory-control-assessments",  audience: "retail" },
  { name: "Shrinkage & Loss Investigations",          slug: "shrinkage-loss-investigations",  audience: "retail" },
  { name: "Year-End Stock Verification for Auditors", slug: "year-end-stock-verification",    audience: "auditors" },
  { name: "Stock Reporting & Certification",          slug: "stock-reporting-certification",  audience: "auditors" },
];
