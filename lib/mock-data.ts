import { MatchCard, PredictionHistoryItem } from "@/lib/types";

export const leagueCatalog = [
  { key: "EPL", name: "АПЛ" },
  { key: "LLIGA", name: "Ла Лига" },
  { key: "BLIGA", name: "Бундеслига" },
  { key: "SA", name: "Серия А" }
] as const;

export const mockMatches: MatchCard[] = [
  {
    fixtureId: 9001,
    league: "EPL",
    leagueName: "АПЛ",
    kickoff: "2026-03-23T19:00:00.000Z",
    venue: "Emirates Stadium",
    status: "NS",
    homeTeam: {
      name: "Arsenal",
      logo: "https://media.api-sports.io/football/teams/42.png",
      form: ["W", "W", "D", "W", "L"]
    },
    awayTeam: {
      name: "Chelsea",
      logo: "https://media.api-sports.io/football/teams/49.png",
      form: ["D", "W", "L", "W", "D"]
    },
    odds: { home: 1.82, draw: 3.65, away: 4.4 },
    stats: {
      homeLast5: { wins: 3, draws: 1, losses: 1, goalsFor: 11, goalsAgainst: 5 },
      awayLast5: { wins: 2, draws: 2, losses: 1, goalsFor: 8, goalsAgainst: 6 },
      h2h: ["Arsenal 2:1 Chelsea", "Chelsea 2:2 Arsenal", "Arsenal 3:1 Chelsea"],
      injuries: ["Chelsea: doubt over first-choice CB", "Arsenal: rotation risk in midfield"],
      insights: ["Arsenal creates more xG at home", "Chelsea struggles against top-6 press"]
    }
  },
  {
    fixtureId: 9002,
    league: "LLIGA",
    leagueName: "Ла Лига",
    kickoff: "2026-03-23T20:00:00.000Z",
    venue: "Estadi Olímpic",
    status: "NS",
    homeTeam: {
      name: "Barcelona",
      logo: "https://media.api-sports.io/football/teams/529.png",
      form: ["W", "W", "W", "D", "W"]
    },
    awayTeam: {
      name: "Sevilla",
      logo: "https://media.api-sports.io/football/teams/536.png",
      form: ["L", "D", "W", "L", "D"]
    },
    odds: { home: 1.5, draw: 4.35, away: 6.4 },
    stats: {
      homeLast5: { wins: 4, draws: 1, losses: 0, goalsFor: 13, goalsAgainst: 4 },
      awayLast5: { wins: 1, draws: 2, losses: 2, goalsFor: 5, goalsAgainst: 9 },
      h2h: ["Barcelona 1:0 Sevilla", "Sevilla 1:2 Barcelona", "Barcelona 3:0 Sevilla"],
      injuries: ["Sevilla: starting striker suspended"],
      insights: ["Barcelona dominates possession in home fixtures", "Sevilla concedes high-quality chances from cutbacks"]
    }
  },
  {
    fixtureId: 9003,
    league: "BLIGA",
    leagueName: "Бундеслига",
    kickoff: "2026-03-24T17:30:00.000Z",
    venue: "Allianz Arena",
    status: "NS",
    homeTeam: {
      name: "Bayern",
      logo: "https://media.api-sports.io/football/teams/157.png",
      form: ["W", "D", "W", "W", "W"]
    },
    awayTeam: {
      name: "Leipzig",
      logo: "https://media.api-sports.io/football/teams/173.png",
      form: ["W", "L", "W", "D", "W"]
    },
    odds: { home: 1.72, draw: 4.05, away: 4.75 },
    stats: {
      homeLast5: { wins: 4, draws: 1, losses: 0, goalsFor: 14, goalsAgainst: 6 },
      awayLast5: { wins: 3, draws: 1, losses: 1, goalsFor: 10, goalsAgainst: 7 },
      h2h: ["Bayern 2:2 Leipzig", "Leipzig 1:3 Bayern", "Bayern 1:0 Leipzig"],
      injuries: ["Bayern: full-back fitness test"],
      insights: ["Both teams average >1.8 xG recently", "Leipzig dangerous in transition but vulnerable on set pieces"]
    }
  },
  {
    fixtureId: 9004,
    league: "SA",
    leagueName: "Серия А",
    kickoff: "2026-03-24T19:45:00.000Z",
    venue: "San Siro",
    status: "NS",
    homeTeam: {
      name: "Inter",
      logo: "https://media.api-sports.io/football/teams/505.png",
      form: ["W", "W", "L", "W", "D"]
    },
    awayTeam: {
      name: "Juventus",
      logo: "https://media.api-sports.io/football/teams/496.png",
      form: ["D", "W", "W", "L", "W"]
    },
    odds: { home: 2.08, draw: 3.2, away: 3.7 },
    stats: {
      homeLast5: { wins: 3, draws: 1, losses: 1, goalsFor: 9, goalsAgainst: 4 },
      awayLast5: { wins: 3, draws: 1, losses: 1, goalsFor: 7, goalsAgainst: 5 },
      h2h: ["Inter 1:1 Juventus", "Juventus 0:1 Inter", "Inter 2:0 Juventus"],
      injuries: ["Juventus: possible absentee at left wing-back"],
      insights: ["Inter allows fewer shots at home", "Juventus matches trend to low-event first halves"]
    }
  }
];

export const mockHistory: PredictionHistoryItem[] = [
  {
    id: "hist-1",
    fixtureId: 8891,
    matchLabel: "Liverpool vs Newcastle",
    predictedOutcome: "П1",
    confidence: 78,
    result: "Win",
    createdAt: "2026-03-20T18:10:00.000Z",
    league: "АПЛ"
  },
  {
    id: "hist-2",
    fixtureId: 8892,
    matchLabel: "Real Madrid vs Valencia",
    predictedOutcome: "П1",
    confidence: 71,
    result: "Loss",
    createdAt: "2026-03-19T20:15:00.000Z",
    league: "Ла Лига"
  },
  {
    id: "hist-3",
    fixtureId: 8893,
    matchLabel: "Milan vs Roma",
    predictedOutcome: "X",
    confidence: 63,
    result: "Pending",
    createdAt: "2026-03-22T09:00:00.000Z",
    league: "Серия А"
  }
];
