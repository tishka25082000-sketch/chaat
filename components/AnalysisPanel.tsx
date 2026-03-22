import { BarChart3, BrainCircuit, ShieldCheck, Siren } from "lucide-react";
import { AnalysisResult, MatchCard } from "@/lib/types";
import ProbabilityBar from "@/components/ProbabilityBar";

export default function AnalysisPanel({ match, analysis }: { match: MatchCard; analysis: AnalysisResult }) {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-cyan-500/20 bg-slate-900/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-cyan-300">{match.leagueName}</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">
              {match.homeTeam.name} vs {match.awayTeam.name}
            </h1>
            <p className="mt-2 text-sm text-slate-400">Матч-аналитика, вероятность исхода и текстовое обоснование от ИИ.</p>
          </div>
          <div className="rounded-3xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-4 text-center">
            <p className="text-xs uppercase tracking-[0.24em] text-emerald-300">Рейтинг уверенности</p>
            <p className="mt-2 text-4xl font-bold text-white">{analysis.confidence}%</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
          <div className="flex items-center gap-3 text-white">
            <BrainCircuit className="h-5 w-5 text-cyan-300" />
            <h2 className="text-xl font-semibold">ИИ-обоснование</h2>
          </div>
          <p className="mt-4 leading-7 text-slate-300">{analysis.rationale}</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-white">
                <BarChart3 className="h-4 w-4 text-emerald-300" />
                <h3 className="font-medium">Ключевые факторы</h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {analysis.keyFactors.map((factor) => (
                  <li key={factor}>• {factor}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-white">
                <Siren className="h-4 w-4 text-amber-300" />
                <h3 className="font-medium">Факторы риска</h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {analysis.riskNotes.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <section className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
            <div className="flex items-center gap-2 text-white">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
              <h2 className="text-xl font-semibold">Вероятности</h2>
            </div>
            <div className="mt-5 space-y-4">
              <ProbabilityBar label="П1" value={analysis.probabilities.home} accent="bg-emerald-400" />
              <ProbabilityBar label="X" value={analysis.probabilities.draw} accent="bg-cyan-400" />
              <ProbabilityBar label="П2" value={analysis.probabilities.away} accent="bg-blue-500" />
            </div>
            <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">Лучший рынок</p>
              <p className="mt-2 text-lg font-semibold text-white">{analysis.recommendedMarket}</p>
              <p className="mt-2 text-sm text-slate-300">Основной исход: {analysis.predictedOutcome}</p>
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 text-sm text-slate-300">
            <h3 className="text-lg font-semibold text-white">Данные матча</h3>
            <div className="mt-4 space-y-3">
              <p>H2H: {match.stats.h2h.join(" · ")}</p>
              <p>Последние 5 игр {match.homeTeam.name}: {match.stats.homeLast5.wins}-{match.stats.homeLast5.draws}-{match.stats.homeLast5.losses}</p>
              <p>Последние 5 игр {match.awayTeam.name}: {match.stats.awayLast5.wins}-{match.stats.awayLast5.draws}-{match.stats.awayLast5.losses}</p>
              <p>Модель: {analysis.model}</p>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
