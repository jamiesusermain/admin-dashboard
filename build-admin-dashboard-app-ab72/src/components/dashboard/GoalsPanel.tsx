import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { goals } from "@/lib/data/dashboard";

export function GoalsPanel() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Strategic goals</CardTitle>
          <p className="text-xs text-slate-400">Progress toward Q1 targets</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {goals.map((goal) => (
          <div key={goal.id} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <p className="font-semibold text-white">{goal.title}</p>
              <p className="text-slate-400">
                {goal.value}
                {goal.unit} / {goal.target}
                {goal.unit}
              </p>
            </div>
            <div className="h-2 rounded-full bg-white/5">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400"
                style={{ width: `${(goal.value / goal.target) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
