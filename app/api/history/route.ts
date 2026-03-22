import { NextResponse } from "next/server";
import { mockHistory } from "@/lib/mock-data";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function GET() {
  const supabase = getSupabaseServerClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("prediction_history")
      .select("id, fixture_id, match_label, predicted_outcome, confidence, result, created_at, league")
      .order("created_at", { ascending: false })
      .limit(8);

    if (!error && data) {
      return NextResponse.json({
        history: data.map((item) => ({
          id: String(item.id),
          fixtureId: item.fixture_id,
          matchLabel: item.match_label,
          predictedOutcome: item.predicted_outcome,
          confidence: item.confidence,
          result: item.result,
          createdAt: item.created_at,
          league: item.league
        }))
      });
    }
  }

  return NextResponse.json({ history: mockHistory });
}
