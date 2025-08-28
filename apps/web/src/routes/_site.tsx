import Header from "@/modules/site/pages/home/components/header";
import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  return (
    <div className='grid grid-rows-[auto_1fr] h-svh'>
      <Header />
      <Outlet />
    </div>
  );
}
