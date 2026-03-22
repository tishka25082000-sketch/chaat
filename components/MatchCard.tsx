import Link from "next/link";
import { ArrowRight, Bot, CalendarClock } from "lucide-react";
import { MatchCard as MatchCardType } from "@/lib/types";

const formatKickoff = (date: string) =>
  new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC"
  }).format(new Date(date));

export default function MatchCard({ match }: { match: MatchCardType }) {
  return (
    <article className="group rounded-3xl border border-cyan-500/20 bg-slate-900/80 p-5 shadow-[0_0_50px_rgba(34,211,238,0.08)] transition hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-[0_0_60px_rgba(16,185,129,0.16)]">
      <div className="flex items-center justify-between">
        <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
          {match.leagueName}
        </span>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <CalendarClock className="h-4 w-4" />
          {formatKickoff(match.kickoff)} UTC
        </div>
      </div>

      <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        {[match.homeTeam, match.awayTeam].map((team, index) => (
          <div key={team.name} className={`flex flex-col ${index === 0 ? "items-start" : "items-end"}`}>
            <img src={team.logo} alt={team.name} className="h-14 w-14 rounded-full bg-white/90 p-1" />
            <p className="mt-3 text-lg font-semibold text-white">{team.name}</p>
            <div className="mt-2 flex gap-1">
              {team.form.map((entry, idx) => (
                <span
                  key={`${team.name}-${idx}`}
                  className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                    entry === "W"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : entry === "L"
                        ? "bg-rose-500/20 text-rose-300"
                        : "bg-slate-700 text-slate-300"
                  }`}
                >
                  {entry}
                </span>
              ))}
            </div>
          </div>
        ))}

        <div className="text-center text-slate-400">vs</div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        {[
          { label: "П1", value: match.odds.home },
          { label: "X", value: match.odds.draw },
          { label: "П2", value: match.odds.away }
        ].map((odd) => (
          <div key={odd.label} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
            <p className="text-xs text-slate-400">{odd.label}</p>
            <p className="mt-1 text-xl font-semibold text-white">{odd.value.toFixed(2)}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">Стадион</p>
          <p className="text-sm font-medium text-slate-200">{match.venue}</p>
        </div>
        <Link
          href={`/match/${match.fixtureId}`}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition group-hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]"
        >
          <Bot className="h-4 w-4" />
          Получить ИИ-анализ
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
