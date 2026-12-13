export type MatchStatus = 'LIVE' | 'UPCOMING' | 'FT';

export type LeagueId =
  | 'premier-league'
  | 'la-liga'
  | 'serie-a'
  | 'bundesliga'
  | 'ligue-1'
  | 'champions-league';

export interface Team {
  id: string;
  name: string;
  shortName: string;
  code: string;
  primaryColor: string;
  secondaryColor: string;
}

export interface League {
  id: LeagueId;
  name: string;
  country: string;
  shortName: string;
  accentColor: string;
  season: string;
  matchday: number;
}

export interface MatchEvent {
  id: string;
  minute: number;
  team: 'home' | 'away';
  type: 'goal' | 'yellow' | 'red' | 'sub';
  player: string;
  assistOrSub?: string;
}

export interface MatchStat {
  label: string;
  home: string | number;
  away: string | number;
  homePct: number;
}

export interface LineupPlayer {
  number: number;
  name: string;
  position: string;
}

export interface H2HMatch {
  date: string;
  competition: string;
  homeTeam: string;
  awayTeam: string;
  score: string;
}

export interface Match {
  id: string;
  leagueId: LeagueId;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number | null;
  awayScore: number | null;
  status: MatchStatus;
  minute?: number;
  kickoffTime: string;
  dateLabel: 'Yesterday' | 'Today' | 'Tomorrow';
  venue: string;
  referee: string;
  featured?: boolean;
  stats?: MatchStat[];
  events?: MatchEvent[];
  lineups?: {
    homeFormation: string;
    awayFormation: string;
    homeXI: LineupPlayer[];
    awayXI: LineupPlayer[];
  };
  h2h?: H2HMatch[];
}

export interface StandingRow {
  position: number;
  teamId: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
  zone?: 'ucl' | 'uel' | 'relegation';
}

export interface TopScorer {
  rank: number;
  player: string;
  teamId: string;
  goals: number;
  assists: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  body: string[];
  category: string;
  publishedAgo: string;
  readTime: string;
  imageUrl: string;
  author: string;
  featured?: boolean;
}
