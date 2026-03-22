import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AnalysisPanel from "@/components/AnalysisPanel";
import { generateMatchAnalysis } from "@/lib/ai-analysis";
import { getMatchByFixtureId } from "@/lib/api-football";

export const dynamic = "force-dynamic";

export default async function MatchAnalyticsPage({ params }: { params: { fixtureId: string } }) {
  const match = await getMatchByFixtureId(Number(params.fixtureId));
  const analysis = await generateMatchAnalysis(match);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,182,212,0.16),_transparent_35%),linear-gradient(180deg,_#020617,_#0f172a)] px-4 py-8 text-white md:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Назад к dashboard
        </Link>
        <AnalysisPanel match={match} analysis={analysis} />
        <footer className="rounded-3xl border border-amber-400/20 bg-amber-500/10 p-5 text-sm leading-6 text-amber-100">
          Предупреждение: ИИ-анализ повышает прозрачность решения, но не устраняет риск проигрыша. Используйте только те суммы, потеря которых для вас допустима.
        </footer>
      </div>
    </main>
  );
}
