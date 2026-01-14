// User roles for the eSports app
export type UserRole = 'player' | 'manager' | 'sponsor' | 'business' | 'viewer';

export interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    role: UserRole;
}

export interface Player {
    id: string;
    name: string;
    gamerTag: string;
    avatar: string;
    teamId?: string;
    teamName?: string;
    role: string; // e.g., "Entry Fragger", "Support", "IGL"
    country: string;
    stats: PlayerStats;
    achievements: Achievement[];
    sponsors: string[];
    bio?: string;
}

export interface PlayerStats {
    kills: number;
    deaths: number;
    assists: number;
    gamesPlayed: number;
    wins: number;
    winRate: number;
    kdRatio: number;
}

export interface Team {
    id: string;
    name: string;
    logo: string;
    banner: string;
    players: string[]; // player IDs
    stats: TeamStats;
    sponsors: string[];
    region: string;
    founded: string;
    bio?: string;
}

export interface TeamStats {
    wins: number;
    losses: number;
    winRate: number;
    tournamentWins: number;
    ranking: number;
}

export interface Match {
    id: string;
    team1: MatchTeam;
    team2: MatchTeam;
    tournament: string;
    tournamentId: string;
    date: string;
    time: string;
    status: 'upcoming' | 'live' | 'completed';
    bestOf: number;
    streamUrl?: string;
}

export interface MatchTeam {
    id: string;
    name: string;
    logo: string;
    score?: number;
}

export interface Event {
    id: string;
    name: string;
    banner: string;
    startDate: string;
    endDate: string;
    location: string;
    prizePool: string;
    teams: string[]; // team IDs
    matches: string[]; // match IDs
    status: 'upcoming' | 'ongoing' | 'completed';
    description?: string;
}

export interface Sponsor {
    id: string;
    name: string;
    logo: string;
    industry: string;
    website: string;
    activeDeals: number;
    sponsoredPlayers: string[];
    sponsoredTeams: string[];
}

export interface Contract {
    id: string;
    type: 'sponsorship' | 'hiring';
    status: 'pending' | 'active' | 'completed' | 'rejected';
    fromId: string;
    fromName: string;
    toId: string;
    toName: string;
    toType: 'player' | 'team';
    value: string;
    duration: string;
    startDate?: string;
    endDate?: string;
    terms?: string;
}

export interface Achievement {
    id: string;
    title: string;
    description: string;
    date: string;
    icon: string;
}

export interface Invitation {
    id: string;
    type: 'team' | 'sponsor';
    fromId: string;
    fromName: string;
    fromLogo: string;
    message: string;
    status: 'pending' | 'accepted' | 'rejected';
    createdAt: string;
}

// Navigation types
export type RootStackParamList = {
    Splash: undefined;
    RoleSelection: undefined;
    Login: undefined;
    Signup: { role: UserRole };
    Main: { role: UserRole };
    MatchDetail: { matchId: string };
    EventDetail: { eventId: string };
    PlayerProfile: { playerId: string };
    TeamProfile: { teamId: string };
    SponsorProfile: { sponsorId: string };
    ContractDetail: { contractId: string };
};
