import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { activityItems } from "@/lib/data/dashboard";
import { CircleDot } from "lucide-react";

const typeColors: Record<string, string> = {
  alert: "text-rose-300",
  payment: "text-emerald-300",
  workflow: "text-sky-300",
  integration: "text-indigo-300",
};

export function ActivityTimeline() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Live activity</CardTitle>
          <p className="text-xs text-slate-400">Realtime process log</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        {activityItems.map((activity, index) => (
          <div key={activity.id} className="relative pl-6">
            {index !== activityItems.length - 1 && <span className="absolute left-2.5 top-5 h-full w-px bg-white/10" />}
            <CircleDot className={`absolute left-0 top-1 h-4 w-4 ${typeColors[activity.type]}`} />
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{activity.timestamp}</p>
            <p className="mt-1 text-sm font-semibold text-white">{activity.title}</p>
            <p className="text-xs text-slate-400">{activity.description}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
