import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    period: "2024-09",
    netRevenue: 4200000,
    foodCostPct: 31.4,
    laborCostPct: 28.1,
    ebitdaPct: 14.8,
    alerts: 3
  });
}
