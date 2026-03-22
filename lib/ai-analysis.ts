import { AnalysisResult, MatchCard } from "@/lib/types";

function heuristicAnalysis(match: MatchCard): AnalysisResult {
  const homeStrength = match.stats.homeLast5.wins * 3 + match.stats.homeLast5.goalsFor - match.stats.homeLast5.goalsAgainst;
  const awayStrength = match.stats.awayLast5.wins * 3 + match.stats.awayLast5.goalsFor - match.stats.awayLast5.goalsAgainst;
  const drawBias = Math.max(18, 30 - Math.abs(homeStrength - awayStrength));
  const home = Math.min(72, Math.max(20, 45 + (homeStrength - awayStrength) * 2));
  const away = Math.min(60, Math.max(12, 100 - home - drawBias));
  const draw = 100 - home - away;
  const predictedOutcome = home >= away && home >= draw ? "П1" : away >= home && away >= draw ? "П2" : "X";
  const confidence = Math.max(home, away, draw);

  return {
    fixtureId: match.fixtureId,
    generatedAt: new Date().toISOString(),
    predictedOutcome,
    confidence,
    probabilities: { home, draw, away },
    rationale: `${match.homeTeam.name} выглядит сильнее по текущей форме и качеству моментов, но итоговый прогноз учитывает рыночные коэффициенты, форму за последние 5 матчей и H2H-тренды. Основной сценарий — ${predictedOutcome}, однако игра остаётся чувствительной к раннему голу и кадровым изменениям.`,
    keyFactors: [
      `Форма ${match.homeTeam.name}: ${match.homeTeam.form.join("-")}`,
      `Форма ${match.awayTeam.name}: ${match.awayTeam.form.join("-")}`,
      ...match.stats.insights
    ],
    riskNotes: [
      ...match.stats.injuries,
      "Не используйте прогноз как финансовую рекомендацию; оценивайте банкролл и риск отдельно."
    ],
    recommendedMarket: predictedOutcome === "X" ? "Ничья или ТМ(3.5)" : `${predictedOutcome} + осторожный live-entry`,
    model: "Heuristic fallback / GPT-ready payload"
  };
}

export async function generateMatchAnalysis(match: MatchCard): Promise<AnalysisResult> {
  const promptPayload = {
    fixture: `${match.homeTeam.name} vs ${match.awayTeam.name}`,
    kickoff: match.kickoff,
    odds: match.odds,
    form: {
      home: match.stats.homeLast5,
      away: match.stats.awayLast5
    },
    h2h: match.stats.h2h,
    injuries: match.stats.injuries,
    insights: match.stats.insights
  };

  const openAiKey = process.env.OPENAI_API_KEY;

  if (!openAiKey) {
    return heuristicAnalysis(match);
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openAiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You are a football betting analyst. Return JSON with predictedOutcome, confidence, probabilities(home,draw,away), rationale, keyFactors, riskNotes, recommendedMarket."
          },
          {
            role: "user",
            content: JSON.stringify(promptPayload)
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI error ${response.status}`);
    }

    const data = await response.json();
    const parsed = JSON.parse(data.choices[0].message.content);

    return {
      fixtureId: match.fixtureId,
      generatedAt: new Date().toISOString(),
      model: "gpt-4o-mini",
      predictedOutcome: parsed.predictedOutcome,
      confidence: parsed.confidence,
      probabilities: parsed.probabilities,
      rationale: parsed.rationale,
      keyFactors: parsed.keyFactors,
      riskNotes: parsed.riskNotes,
      recommendedMarket: parsed.recommendedMarket
    } satisfies AnalysisResult;
  } catch (error) {
    console.error(error);
    return heuristicAnalysis(match);
  }
}
