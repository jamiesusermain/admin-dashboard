import { Activity, BarChart3, Layers3, LifeBuoy, Settings, UsersRound } from "lucide-react";

const mainNav = [
  { icon: BarChart3, label: "Overview", href: "#" },
  { icon: Layers3, label: "Pipelines", href: "#pipelines" },
  { icon: UsersRound, label: "Customers", href: "#customers" },
  { icon: Activity, label: "Automation", href: "#automation" },
];

const helpNav = [
  { icon: LifeBuoy, label: "Support", href: "#support" },
  { icon: Settings, label: "Settings", href: "#settings" },
];

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/5 bg-slate-950/70 px-6 py-8 lg:flex lg:flex-col">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300/70">NovaOps</p>
        <p className="mt-1 text-sm text-slate-400">Admin Console</p>
      </div>
      <nav className="mt-8 flex-1 space-y-7 text-sm">
        <div>
          <p className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] text-slate-500">Workspace</p>
          <ul className="space-y-1">
            {mainNav.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="flex items-center gap-3 rounded-xl px-3 py-2 text-slate-300 transition hover:bg-white/5 hover:text-white">
                  <item.icon className="h-4 w-4 text-emerald-300" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] text-slate-500">Help</p>
          <ul className="space-y-1">
            {helpNav.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="flex items-center gap-3 rounded-xl px-3 py-2 text-slate-300 transition hover:bg-white/5 hover:text-white">
                  <item.icon className="h-4 w-4 text-sky-300" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Status</p>
        <p className="mt-2 text-sm text-white">All services operational</p>
        <p className="text-xs text-slate-400">Updated 3 min ago</p>
      </div>
    </aside>
  );
}
