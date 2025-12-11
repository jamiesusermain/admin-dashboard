import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { revenueTrend } from "@/lib/data/dashboard";
import { formatCurrency } from "@/lib/formatters";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function RevenueChart() {
  return (
    <Card className="h-full">
      <CardHeader className="items-start justify-between">
        <div>
          <CardTitle>Revenue cadence</CardTitle>
          <p className="text-xs text-slate-400">Actual vs target (rolling 6 months)</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />Actual
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-slate-500" />Target
          </span>
        </div>
      </CardHeader>
      <CardContent className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueTrend} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#34d399" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#065f46" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(241,245,249,0.05)" vertical={false} />
            <XAxis dataKey="month" stroke="rgba(226,232,240,0.4)" tickLine={false} axisLine={false} />
            <YAxis
              stroke="rgba(226,232,240,0.4)"
              tickFormatter={(value) => value / 1000 + "k"}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ stroke: "rgba(255,255,255,0.2)" }}
              content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;
                const [actual, target] = payload;
                return (
                  <div className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-xs">
                    <p className="font-semibold text-white">{label}</p>
                    <p className="text-emerald-300">Actual: {formatCurrency(actual.value as number)}</p>
                    <p className="text-slate-400">Target: {formatCurrency(target.value as number)}</p>
                  </div>
                );
              }}
            />
            <Area
              type="monotone"
              dataKey="current"
              stroke="#34d399"
              fillOpacity={1}
              fill="url(#colorActual)"
              strokeWidth={2}
            />
            <Area type="monotone" dataKey="target" stroke="#94a3b8" strokeDasharray="4 8" fillOpacity={0} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
