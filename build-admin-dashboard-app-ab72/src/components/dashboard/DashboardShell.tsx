'use client';

import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { ActivityTimeline } from "@/components/dashboard/ActivityTimeline";
import { ChannelBreakdown } from "@/components/dashboard/ChannelBreakdown";
import { GoalsPanel } from "@/components/dashboard/GoalsPanel";
import { KpiGrid } from "@/components/dashboard/KpiGrid";
import { OrdersTable } from "@/components/dashboard/OrdersTable";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { TeamPanel } from "@/components/dashboard/TeamPanel";

export function DashboardShell() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 px-4 pb-10 pt-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-6">
            <KpiGrid />
            <section className="grid gap-6 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <RevenueChart />
              </div>
              <ChannelBreakdown />
            </section>
            <section className="grid gap-6 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <OrdersTable />
              </div>
              <GoalsPanel />
            </section>
            <section className="grid gap-6 xl:grid-cols-3">
              <ActivityTimeline />
              <div className="xl:col-span-2">
                <TeamPanel />
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
