import { NextRequest, NextResponse } from "next/server";
import { getUpcomingMatches } from "@/lib/api-football";

export async function GET(request: NextRequest) {
  const league = request.nextUrl.searchParams.get("league") ?? undefined;
  const matches = await getUpcomingMatches(league);
  return NextResponse.json({ matches });
}
