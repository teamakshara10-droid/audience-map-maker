import { createFileRoute, redirect } from "@tanstack/react-router";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/")({
  beforeLoad: () => { throw redirect({ to: "/dashboard", replace: true }); },
  head: () => ({
    meta: [
      { title: `${BRAND.name} — AI learning for grades 9–12` },
      { name: "description", content: BRAND.description },
      { property: "og:title", content: `${BRAND.name} — AI learning for grades 9–12` },
      { property: "og:description", content: BRAND.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});
