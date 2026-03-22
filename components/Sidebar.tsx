"use client";

import { History, Layers3, ShieldAlert } from "lucide-react";
import { PredictionHistoryItem } from "@/lib/types";

const leagueLabels = ["АПЛ", "Ла Лига", "Бундеслига", "Серия А"];

export default function Sidebar({
  selectedLeague,
  onSelectLeague,
  history
}: {
  selectedLeague: string;
  onSelectLeague: (league: string) => void;
  history: PredictionHistoryItem[];
}) {
  return (
    <aside className="rounded-3xl border border-cyan-500/20 bg-slate-950/70 p-5 shadow-[0_0_40px_rgba(6,182,212,0.15)] backdrop-blur">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <div className="rounded-2xl bg-cyan-500/15 p-3 text-cyan-300">
          <Layers3 className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm text-slate-400">Leagues</p>
          <h2 className="font-semibold text-white">Фильтр турниров</h2>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {["ALL", ...leagueLabels].map((league) => (
          <button
            key={league}
            onClick={() => onSelectLeague(league)}
            className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
              selectedLeague === league
                ? "border-emerald-400 bg-emerald-500/15 text-emerald-200"
                : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:bg-cyan-500/10"
            }`}
          >
            <span>{league === "ALL" ? "Все лиги" : league}</span>
            <span className="text-xs text-slate-500">live</span>
          </button>
        ))}
      </div>

      <div className="mt-8 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-white">
          <History className="h-4 w-4 text-cyan-300" />
          <h3 className="font-semibold">Моя история</h3>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {history.map((item) => (
          <div key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-white">{item.matchLabel}</p>
                <p className="text-xs text-slate-400">{item.league}</p>
              </div>
              <span
                className={`rounded-full px-2 py-1 text-xs ${
                  item.result === "Win"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : item.result === "Loss"
                      ? "bg-rose-500/15 text-rose-300"
                      : "bg-amber-500/15 text-amber-300"
                }`}
              >
                {item.result}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-300">
              Прогноз: {item.predictedOutcome} · Уверенность {item.confidence}%
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-amber-400/20 bg-amber-500/10 p-4 text-sm text-amber-100">
        <div className="flex items-center gap-2 font-medium">
          <ShieldAlert className="h-4 w-4" />
          Responsible Play
        </div>
        <p className="mt-2 text-xs leading-5 text-amber-100/80">
          ИИ-модель помогает структурировать данные, но не гарантирует исход события.
        </p>
      </div>
    </aside>
  );
}
