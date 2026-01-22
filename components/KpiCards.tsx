const kpis = [
  { label: "Чистая выручка", value: "4.2 млн ₽", trend: "+6%" },
  { label: "Food cost %", value: "31.4%", trend: "-1.2 п.п." },
  { label: "ФОТ %", value: "28.1%", trend: "+0.6 п.п." },
  { label: "EBITDA %", value: "14.8%", trend: "+0.9 п.п." }
];

export default function KpiCards() {
  return (
    <section className="grid gap-4 md:grid-cols-4">
      {kpis.map((kpi) => (
        <div key={kpi.label} className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">{kpi.label}</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold text-ink">{kpi.value}</span>
            <span className="text-sm font-medium text-success">{kpi.trend}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
