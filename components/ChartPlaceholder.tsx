export default function ChartPlaceholder({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div>
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
      <div className="mt-4 h-48 rounded-xl border border-dashed border-slate-200 bg-slate-50" />
    </div>
  );
}
