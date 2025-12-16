// src/types.ts

export type Currency = number;
export type ISODate = string;

export interface IncentiveCampaign {
  id: string;
  name: string;
  description: string;
  status: 'ACTIVE' | 'UPCOMING' | 'COMPLETED';
  startDate: ISODate;
  endDate: ISODate;
  theme: {
    primaryColor: string;
    backgroundImageUrl: string;
  };
}

export interface RankTrend {
  direction: 'UP' | 'DOWN' | 'STAGNANT';
  delta: number;
  label: string;
}

export interface AgentProfile {
  id: string;
  displayName: string;
  avatarUrl?: string;
  region: string;
  isCurrentUser: boolean;
}

export interface LeaderboardRow {
  rank: number;
  agent: AgentProfile;
  totalPolicyValue: Currency;
  weeklyTrend: RankTrend;
  monthlyTrend: RankTrend;
  statusBadge: 'HOT_STREAK' | 'COLD' | 'STEADY' | 'CLIMBER';
}

export interface TrekMilestone {
  id: string;
  thresholdValue: Currency;
  title: string;
  isUnlocked: boolean;
  icon: 'GEAR' | 'PLANE' | 'LION';
}

export interface TrekProgress {
  currentValue: Currency;
  percentComplete: number;
  projectedFinishValue: Currency;
  currentMilestone: TrekMilestone | null;
  nextMilestone: TrekMilestone | null;
  allMilestones: TrekMilestone[];
}