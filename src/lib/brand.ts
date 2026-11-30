/**
 * Centralized brand configuration for this template.
 *
 * Remixers: change the values here to rebrand the entire app — copy in
 * sidebar/topbar lockups, login screen, head meta, email templates,
 * onboarding copy, AI placeholders, etc. all read from BRAND.
 */
export const BRAND = {
  /** Full product name shown in lockups, titles, and email "from" lines. */
  name: "AIgnite",
  /** Short label for tight spaces (mobile nav, collapsed sidebar tooltips). */
  shortName: "AIgnite",
  /** One-line tagline used in headers and email footers. */
  tagline: "Campaign ops with AI in the loop",
  /** Short marketing description for meta tags and onboarding. */
  description:
    "AIgnite is a marketing command center for campaign work — briefs, launch checklists, standardized UTM links, a shared calendar, funnel targets, and performance dashboards, with an AI copilot that drafts the busywork.",
  /**
   * Placeholder domain used in example URLs (Commander AI input hints, etc.).
   * Keep this neutral — it should NOT match the email-sending domain.
   */
  domain: "example.com",
  /**
   * Optional support inbox surfaced in error/empty states.
   * Remixers: replace with your real support address (or set to undefined
   * to hide the "Contact support" affordance everywhere).
   */
  supportEmail: "support@example.com",
} as const;

export type Brand = typeof BRAND;
