import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    period: "2024-09",
    netRevenue: 4200000,
    cogs: 1320000,
    labor: 1180000,
    opex: 820000,
    ebitda: 880000,
    taxes: 120000,
    netProfit: 760000
  });
}
