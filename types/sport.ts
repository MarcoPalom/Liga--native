export interface Sport {
  name: string;
  icon: string;
  tournaments: number;
  teams: number;
  nextDate: string;
}

export interface LandingStats {
  activeTournaments: number;
  registeredTeams: number;
  scheduledMatches: number;
}

