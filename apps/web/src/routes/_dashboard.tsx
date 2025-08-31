import { Outlet, createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/dashboard/sidebar/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { SiteHeader } from "@/components/dashboard/sidebar/site-header";

export const Route = createFileRoute("/_dashboard")({
  component: DashboardLayout,
});

function DashboardLayout() {
  return (
    <SidebarProvider>
      <div className='flex h-svh w-full'>
        <AppSidebar />
        <div className='flex flex-1 flex-col min-w-0'>
          <SiteHeader />
          <main className='flex-1 overflow-auto bg-background'>
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
