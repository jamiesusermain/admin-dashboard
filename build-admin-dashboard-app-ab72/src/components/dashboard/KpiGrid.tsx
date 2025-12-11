import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { kpis } from "@/lib/data/dashboard";
import { classNames, formatCompact, formatCurrency, formatDelta, formatPercent, getDeltaIntent } from "@/lib/formatters";
import type { LucideIcon } from "lucide-react";
import { Activity, Coins, LifeBuoy, ShoppingBag } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Coins,
  ShoppingBag,
  Activity,
  LifeBuoy,
};

export function KpiGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => {
        const Icon = iconMap[kpi.icon] ?? Coins;
        const intent = getDeltaIntent(kpi.change, kpi.goalDirection === "down");
        const intentColor =
          intent === "positive"
            ? "text-emerald-300"
            : intent === "negative"
            ? "text-rose-300"
            : "text-slate-400";

        return (
          <Card key={kpi.id} className="h-full bg-gradient-to-b from-white/10 to-white/0">
            <CardHeader className="items-start gap-3">
              <span className="rounded-2xl bg-white/5 p-2 text-emerald-300">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <CardTitle className="text-xs text-slate-400">{kpi.label}</CardTitle>
                {kpi.subtitle && <p className="text-[0.7rem] text-slate-500">{kpi.subtitle}</p>}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-white">
                {kpi.unit === "currency" && formatCurrency(kpi.value)}
                {kpi.unit === "number" && formatCompact(kpi.value)}
                {kpi.unit === "percent" && formatPercent(kpi.value, 0)}
                {!kpi.unit && formatCompact(kpi.value)}
              </p>
              <p className={classNames("mt-2 text-sm", intentColor)}>{formatDelta(kpi.change)}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
