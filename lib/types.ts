export type LeagueKey = "EPL" | "LLIGA" | "BLIGA" | "SA";

export type MatchCard = {
  fixtureId: number;
  league: LeagueKey;
  leagueName: string;
  kickoff: string;
  venue: string;
  status: string;
  homeTeam: {
    name: string;
    logo: string;
    form: string[];
  };
  awayTeam: {
    name: string;
    logo: string;
    form: string[];
  };
  odds: {
    home: number;
    draw: number;
    away: number;
  };
  stats: {
    homeLast5: { wins: number; draws: number; losses: number; goalsFor: number; goalsAgainst: number };
    awayLast5: { wins: number; draws: number; losses: number; goalsFor: number; goalsAgainst: number };
    h2h: string[];
    injuries: string[];
    insights: string[];
  };
};

export type AnalysisResult = {
  fixtureId: number;
  generatedAt: string;
  predictedOutcome: "П1" | "X" | "П2";
  confidence: number;
  probabilities: {
    home: number;
    draw: number;
    away: number;
  };
  rationale: string;
  keyFactors: string[];
  riskNotes: string[];
  recommendedMarket: string;
  model: string;
};

export type PredictionHistoryItem = {
  id: string;
  fixtureId: number;
  matchLabel: string;
  predictedOutcome: string;
  confidence: number;
  result: "Win" | "Loss" | "Pending";
  createdAt: string;
  league: string;
};
