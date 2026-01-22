const alerts = [
  {
    title: "Food cost выше нормы",
    severity: "critical",
    description: "Фактический food cost 34% против целевых 30%."
  },
  {
    title: "P&L прибыльный, но денег не хватает",
    severity: "warn",
    description: "Кассовый разрыв через 6 дней из-за лагов эквайринга."
  },
  {
    title: "Закупки растут быстрее выручки",
    severity: "info",
    description: "Рост закупок +12% при росте выручки +4%."
  }
];

const severityStyles: Record<string, string> = {
  info: "border-blue-200 bg-blue-50 text-blue-700",
  warn: "border-amber-200 bg-amber-50 text-amber-700",
  critical: "border-red-200 bg-red-50 text-red-700"
};

export default function AlertList() {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Детекторы проблем</h2>
        <button className="text-sm font-medium text-primary">Все алерты →</button>
      </div>
      <div className="mt-4 space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.title}
            className={`rounded-xl border p-4 ${severityStyles[alert.severity]}`}
          >
            <div className="flex items-center justify-between">
              <p className="font-semibold">{alert.title}</p>
              <span className="text-xs uppercase">{alert.severity}</span>
            </div>
            <p className="mt-1 text-sm">{alert.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
