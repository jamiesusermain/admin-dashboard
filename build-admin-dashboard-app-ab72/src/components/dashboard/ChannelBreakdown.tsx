import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { channelMetrics } from "@/lib/data/dashboard";
import { classNames, formatCurrency, formatDelta, getDeltaIntent } from "@/lib/formatters";

const maxRevenue = Math.max(...channelMetrics.map((channel) => channel.revenue));

export function ChannelBreakdown() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Channel mix</CardTitle>
          <p className="text-xs text-slate-400">Share of net revenue</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {channelMetrics.map((channel) => {
          const intent = getDeltaIntent(channel.change);
          const accent = intent === "positive" ? "bg-emerald-400" : intent === "negative" ? "bg-rose-400" : "bg-slate-500";

          return (
            <div key={channel.channel} className="space-y-2 rounded-2xl border border-white/5 p-3">
              <div className="flex items-center justify-between text-sm">
                <p className="font-semibold text-white">{channel.channel}</p>
                <p className="text-slate-400">{formatCurrency(channel.revenue)}</p>
              </div>
              <div className="h-2 rounded-full bg-white/5">
                <div
                  className={classNames("h-2 rounded-full", accent)}
                  style={{ width: `${Math.min(100, (channel.revenue / maxRevenue) * 100)}%` }}
                />
              </div>
              <p className={classNames("text-xs", intent === "positive" ? "text-emerald-300" : "text-rose-300")}>{formatDelta(channel.change)}</p>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
