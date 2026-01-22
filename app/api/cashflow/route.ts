import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    period: "2024-09",
    openingBalance: 350000,
    inflows: 4100000,
    outflows: 3920000,
    closingBalance: 530000,
    projectedGapDay: "2024-09-26"
  });
}
