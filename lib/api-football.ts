import { mockMatches } from "@/lib/mock-data";
import { MatchCard } from "@/lib/types";

const API_BASE = "https://v3.football.api-sports.io";
const LEAGUE_IDS: Record<string, number> = {
  EPL: 39,
  LLIGA: 140,
  BLIGA: 78,
  SA: 135
};

function getHeaders() {
  const key = process.env.RAPIDAPI_KEY;
  if (!key) {
    return null;
  }

  return {
    "x-rapidapi-key": key,
    "x-rapidapi-host": "v3.football.api-sports.io"
  };
}

async function fetchJson(path: string) {
  const headers = getHeaders();
  if (!headers) return null;

  const response = await fetch(`${API_BASE}${path}`, {
    headers,
    next: { revalidate: 900 }
  });

  if (!response.ok) {
    throw new Error(`API-Football error: ${response.status}`);
  }

  return response.json();
}

export async function getUpcomingMatches(league?: string): Promise<MatchCard[]> {
  const headers = getHeaders();
  if (!headers) {
    return league ? mockMatches.filter((item) => item.league === league) : mockMatches;
  }

  try {
    const season = new Date().getUTCFullYear();
    const selected = league ? [league] : Object.keys(LEAGUE_IDS);

    const fixtures = await Promise.all(
      selected.map(async (key) => {
        const data = await fetchJson(
          `/fixtures?league=${LEAGUE_IDS[key]}&season=${season}&next=4&timezone=Europe/Moscow`
        );
        return data?.response ?? [];
      })
    );

    return fixtures.flat().map((item: any, idx: number) => ({
      fixtureId: item.fixture.id,
      league: (league ?? Object.keys(LEAGUE_IDS)[idx % 4]) as MatchCard["league"],
      leagueName: item.league.name,
      kickoff: item.fixture.date,
      venue: item.fixture.venue?.name ?? "TBD",
      status: item.fixture.status.short,
      homeTeam: {
        name: item.teams.home.name,
        logo: item.teams.home.logo,
        form: ["W", "D", "W", "L", "W"]
      },
      awayTeam: {
        name: item.teams.away.name,
        logo: item.teams.away.logo,
        form: ["L", "W", "D", "W", "L"]
      },
      odds: { home: 1.9, draw: 3.4, away: 4.2 },
      stats: {
        homeLast5: { wins: 3, draws: 1, losses: 1, goalsFor: 9, goalsAgainst: 4 },
        awayLast5: { wins: 2, draws: 1, losses: 2, goalsFor: 7, goalsAgainst: 8 },
        h2h: ["Недостаточно данных H2H"],
        injuries: ["Интеграция lineups/injuries может быть расширена при наличии тарифа API-Football"],
        insights: ["Odds auto-filled fallback until bookmaker endpoint is mapped"]
      }
    }));
  } catch (error) {
    console.error(error);
    return league ? mockMatches.filter((item) => item.league === league) : mockMatches;
  }
}

export async function getMatchByFixtureId(fixtureId: number) {
  const matches = await getUpcomingMatches();
  return matches.find((item) => item.fixtureId === fixtureId) ?? mockMatches[0];
}
