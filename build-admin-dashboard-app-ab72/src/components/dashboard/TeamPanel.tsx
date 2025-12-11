import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { team } from "@/lib/data/dashboard";
import { classNames, formatDelta } from "@/lib/formatters";
import { TrendingDown, TrendingUp } from "lucide-react";

export function TeamPanel() {
  return (
    <Card>
      <CardHeader className="items-start justify-between">
        <div>
          <CardTitle>Team load</CardTitle>
          <p className="text-xs text-slate-400">Focus + blockers</p>
        </div>
        <button className="text-xs font-semibold text-slate-300 hover:text-white">Share update</button>
      </CardHeader>
      <CardContent className="space-y-4">
        {team.map((member) => {
          const isUp = member.trend === "up";
          return (
            <div key={member.id} className="flex items-center gap-4 rounded-2xl border border-white/5 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                {member.avatar}
              </div>
                <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">{member.name}</p>
                    <p className="text-xs text-slate-400">{member.role}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    {isUp ? (
                      <TrendingUp className="h-4 w-4 text-emerald-300" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-rose-300" />
                    )}
                    <span className={classNames(isUp ? "text-emerald-300" : "text-rose-300")}>
                      {formatDelta(member.trendValue)}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                  <span>Focus: {member.focus}</span>
                  <span>Tasks: {member.tasks}</span>
                  <span>Blockers: {member.blockers}</span>
                </div>
                <div className="h-2 rounded-full bg-white/10">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400"
                    style={{ width: `${member.score}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
