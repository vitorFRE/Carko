import { createFileRoute } from "@tanstack/react-router";
import HomePage from "@/modules/site/pages/home";

export const Route = createFileRoute("/_site/")({
  component: HomePage,
});
