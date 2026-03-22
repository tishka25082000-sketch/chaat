import { NextRequest, NextResponse } from "next/server";
import { generateMatchAnalysis } from "@/lib/ai-analysis";
import { getMatchByFixtureId } from "@/lib/api-football";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const fixtureId = Number(request.nextUrl.searchParams.get("fixtureId"));
  const match = await getMatchByFixtureId(fixtureId);
  const analysis = await generateMatchAnalysis(match);

  const supabase = getSupabaseServerClient();
  if (supabase) {
    await supabase.from("prediction_history").insert({
      fixture_id: analysis.fixtureId,
      match_label: `${match.homeTeam.name} vs ${match.awayTeam.name}`,
      predicted_outcome: analysis.predictedOutcome,
      confidence: analysis.confidence,
      result: "Pending",
      league: match.leagueName,
      payload: analysis
    });
  }

  return NextResponse.json({ match, analysis });
}
