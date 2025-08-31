import { VehiclesPage } from "@/modules/dashboard/pages/vehicles";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_dashboard/vehicles")({
  component: RouteComponent,
});

function RouteComponent() {
  return <VehiclesPage />;
}
