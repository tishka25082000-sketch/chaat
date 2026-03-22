"use client";

import { useEffect, useMemo, useState } from "react";
import { Activity, DatabaseZap, Sparkles, Trophy } from "lucide-react";
import MatchCard from "@/components/MatchCard";
import Sidebar from "@/components/Sidebar";
import { MatchCard as MatchCardType, PredictionHistoryItem } from "@/lib/types";

const stats = [
  { label: "Матчей в модели", value: "16+", icon: Trophy },
  { label: "AI response", value: "< 12 сек", icon: Sparkles },
  { label: "История прогнозов", value: "Supabase", icon: DatabaseZap },
  { label: "Odds refresh", value: "15 мин", icon: Activity }
];

export default function Home() {
  const [league, setLeague] = useState("ALL");
  const [matches, setMatches] = useState<MatchCardType[]>([]);
  const [history, setHistory] = useState<PredictionHistoryItem[]>([]);

  useEffect(() => {
    const params = league === "ALL" ? "" : `?league=${encodeURIComponent(league === "Ла Лига" ? "LLIGA" : league === "АПЛ" ? "EPL" : league === "Бундеслига" ? "BLIGA" : "SA")}`;

    fetch(`/api/matches${params}`)
      .then((res) => res.json())
      .then((data) => setMatches(data.matches));

    fetch("/api/history")
      .then((res) => res.json())
      .then((data) => setHistory(data.history));
  }, [league]);

  const headline = useMemo(() => {
    if (league === "ALL") return "Все топ-лиги";
    return league;
  }, [league]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,182,212,0.16),_transparent_35%),radial-gradient(circle_at_right,_rgba(16,185,129,0.12),_transparent_20%),linear-gradient(180deg,_#020617,_#0f172a)] px-4 py-8 text-white md:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[320px_1fr]">
        <Sidebar selectedLeague={league} onSelectLeague={setLeague} history={history} />

        <section className="space-y-6">
          <header className="rounded-[32px] border border-cyan-500/20 bg-slate-950/60 p-8 shadow-[0_0_60px_rgba(34,211,238,0.10)] backdrop-blur">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="max-w-3xl">
                <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-300">Football AI Forecast Hub</p>
                <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
                  Dashboard прогнозов на футбол с ИИ, odds и историей исходов.
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
                  Тёмная неоновая панель для ближайших матчей: карточки, коэффициенты П1/X/П2, RapidAPI / API-Football, AI-анализ последних 5 игр и хранение истории прогнозов в Supabase.
                </p>
              </div>
              <div className="rounded-3xl border border-emerald-400/20 bg-emerald-500/10 px-5 py-4 text-sm text-emerald-100">
                <p>Сейчас в фокусе</p>
                <p className="mt-2 text-2xl font-semibold text-white">{headline}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {stats.map(({ label, value, icon: Icon }) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-3 text-cyan-300">
                    <Icon className="h-5 w-5" />
                    <p className="text-sm text-slate-300">{label}</p>
                  </div>
                  <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </header>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Upcoming fixtures</p>
                <h2 className="text-2xl font-semibold">Ближайшие матчи</h2>
              </div>
              <p className="text-sm text-slate-400">{matches.length} карточек доступно</p>
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              {matches.map((match) => (
                <MatchCard key={match.fixtureId} match={match} />
              ))}
            </div>
          </section>

          <footer className="rounded-3xl border border-amber-400/20 bg-amber-500/10 p-5 text-sm leading-6 text-amber-100">
            <strong className="font-semibold">Предупреждение о рисках азартных игр:</strong> прогнозы генерируются моделью ИИ на основе статистики и коэффициентов, могут ошибаться и не являются инвестиционной или беттинговой рекомендацией. Устанавливайте лимиты и играйте ответственно.
          </footer>
        </section>
      </div>
    </main>
  );
}
