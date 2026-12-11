// lib/trust.ts
// Social proof shown on the homepage.
//
// ADD ONLY REAL TESTIMONIALS, with the client's written permission.
// Invented or unverifiable quotes mislead visitors and can breach consumer
// protection rules and Google's guidelines. While this list is empty, the
// testimonials section is not rendered at all.
//
// Example entry (delete this comment block's example once you add real ones):
//   {
//     quote: "…the client's own words, unedited in meaning…",
//     name: "Full name",
//     role: "Role (optional)",
//     company: "Company (optional)",
//   },

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  company?: string;
};

export const TESTIMONIALS: Testimonial[] = [];
