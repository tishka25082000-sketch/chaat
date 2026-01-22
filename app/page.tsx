import AlertList from "@/components/AlertList";
import ChartPlaceholder from "@/components/ChartPlaceholder";
import KpiCards from "@/components/KpiCards";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10">
      <header className="space-y-3">
        <p className="text-sm font-medium text-primary">Restaurant Finance OS</p>
        <h1 className="text-3xl font-semibold">Финансовая модель ресторана в одном окне</h1>
        <p className="max-w-3xl text-base text-slate-600">
          P&L + Cash Flow, KPI, детекторы проблем и сценарный анализ. Вводите данные вручную или
          загружайте CSV/XLSX — система автоматически рассчитывает показатели и предупреждает о
          рисках кассовых разрывов.
        </p>
      </header>

      <section className="flex flex-wrap gap-3">
        {["Период: неделя", "Ресторан: Demo", "Сценарий: Факт"].map((pill) => (
          <span
            key={pill}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
          >
            {pill}
          </span>
        ))}
      </section>

      <KpiCards />

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="grid gap-6">
          <ChartPlaceholder
            title="Выручка по дням (каналы)"
            subtitle="Stacked: зал, доставка, навынос"
          />
          <ChartPlaceholder
            title="P&L структура"
            subtitle="Чистая выручка vs COGS vs ФОТ vs OPEX"
          />
        </div>
        <div className="space-y-6">
          <ChartPlaceholder
            title="Cash Flow"
            subtitle="Остаток денег и прогноз кассового разрыва"
          />
          <AlertList />
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">AI-ассистент управляющего</h2>
        <p className="mt-2 text-sm text-slate-600">
          Задайте вопрос в формате “почему упала прибыль?” или “что делать с фудкостом?”.
          Ассистент использует только агрегированные данные и возвращает объяснения с ссылками на
          расчёты.
        </p>
        <div className="mt-4 flex flex-col gap-3 md:flex-row">
          <input
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm"
            placeholder="Введите вопрос..."
          />
          <button className="rounded-xl bg-primary px-6 py-3 text-sm font-medium text-white">
            Получить ответ
          </button>
        </div>
      </section>
    </main>
  );
}
