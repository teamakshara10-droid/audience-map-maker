import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/learn")({ component: LearnLayout });

function LearnLayout() {
  return <Outlet />;
}
