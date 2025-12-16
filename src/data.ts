// src/data.ts
import type { IncentiveCampaign, TrekProgress, LeaderboardRow } from './types';

export const CAMPAIGNS: IncentiveCampaign[] = [
  {
    id: "cam_safari_2025",
    name: "Q4 Road to Safari",
    description: "Sell $500k in policies to join us in Kenya!",
    status: "ACTIVE",
    startDate: "2025-10-01",
    endDate: "2025-12-31",
    theme: { primaryColor: "#F4C430", backgroundImageUrl: "linear-gradient(to right, #243B55, #141E30)" }
  },
  {
    id: "cam_pres_club",
    name: "President's Club 2026",
    description: "Annual luxury retreat.",
    status: "UPCOMING",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    theme: { primaryColor: "#000080", backgroundImageUrl: "linear-gradient(to right, #000046, #1CB5E0)" }
  }
];
type CampaignSummary = {
  totalRevenue: number;
  participatingAgents: number;
  projectedFinish: number;
  topPerformer: string;
};

type CampaignDataset = {
  trek: TrekProgress;
  leaderboard: LeaderboardRow[];
  summary: CampaignSummary;
};

const CAMPAIGN_DATA: Record<IncentiveCampaign['id'], CampaignDataset> = {
  cam_safari_2025: {
    trek: {
      currentValue: 380000,
      percentComplete: 76,
      projectedFinishValue: 420000,
      currentMilestone: { id: "ms_2", thresholdValue: 250000, title: "Flight Voucher", isUnlocked: true, icon: 'PLANE' },
      nextMilestone: { id: "ms_3", thresholdValue: 500000, title: "The Safari Trip", isUnlocked: false, icon: 'LION' },
      allMilestones: [
        { id: "ms_1", thresholdValue: 100000, title: "Gear Kit", isUnlocked: true, icon: 'GEAR' },
        { id: "ms_2", thresholdValue: 250000, title: "Flight Voucher", isUnlocked: true, icon: 'PLANE' },
        { id: "ms_3", thresholdValue: 500000, title: "The Safari Trip", isUnlocked: false, icon: 'LION' }
      ]
    },
    leaderboard: [
      { rank: 1, totalPolicyValue: 450000, agent: { id: "u_99", displayName: "Sarah Jenkins", region: "West", isCurrentUser: false }, weeklyTrend: { direction: "UP", delta: 2, label: "Up 2" }, monthlyTrend: { direction: "UP", delta: 5, label: "Up 5" }, statusBadge: "HOT_STREAK" },
      { rank: 2, totalPolicyValue: 442000, agent: { id: "u_88", displayName: "Mike Ross", region: "East", isCurrentUser: false }, weeklyTrend: { direction: "DOWN", delta: 1, label: "Down 1" }, monthlyTrend: { direction: "STAGNANT", delta: 0, label: "Same" }, statusBadge: "STEADY" },
      { rank: 3, totalPolicyValue: 410000, agent: { id: "u_77", displayName: "Jessica Pearson", region: "NY", isCurrentUser: false }, weeklyTrend: { direction: "STAGNANT", delta: 0, label: "Same" }, monthlyTrend: { direction: "DOWN", delta: 1, label: "Down 1" }, statusBadge: "COLD" },
      { rank: 4, totalPolicyValue: 380000, agent: { id: "u_123", displayName: "John Doe", region: "North East", isCurrentUser: true }, weeklyTrend: { direction: "UP", delta: 4, label: "Up 4" }, monthlyTrend: { direction: "UP", delta: 10, label: "Up 10" }, statusBadge: "CLIMBER" },
      { rank: 5, totalPolicyValue: 365000, agent: { id: "u_66", displayName: "Louis Litt", region: "Central", isCurrentUser: false }, weeklyTrend: { direction: "UP", delta: 1, label: "Up 1" }, monthlyTrend: { direction: "STAGNANT", delta: 0, label: "Same" }, statusBadge: "STEADY" },
      { rank: 6, totalPolicyValue: 310000, agent: { id: "u_55", displayName: "Harvey Specter", region: "NY", isCurrentUser: false }, weeklyTrend: { direction: "DOWN", delta: 2, label: "Down 2" }, monthlyTrend: { direction: "DOWN", delta: 4, label: "Down 4" }, statusBadge: "COLD" }
    ],
    summary: {
      totalRevenue: 4520000,
      participatingAgents: 142,
      projectedFinish: 5200000,
      topPerformer: "Sarah Jenkins"
    }
  },
  cam_pres_club: {
    trek: {
      currentValue: 950000,
      percentComplete: 70,
      projectedFinishValue: 1350000,
      currentMilestone: { id: "ms_pc_2", thresholdValue: 600000, title: "Business-Class Upgrade", isUnlocked: true, icon: 'PLANE' },
      nextMilestone: { id: "ms_pc_3", thresholdValue: 900000, title: "Suite Upgrade", isUnlocked: false, icon: 'GEAR' },
      allMilestones: [
        { id: "ms_pc_1", thresholdValue: 300000, title: "Welcome Retreat Credit", isUnlocked: true, icon: 'GEAR' },
        { id: "ms_pc_2", thresholdValue: 600000, title: "Business-Class Upgrade", isUnlocked: true, icon: 'PLANE' },
        { id: "ms_pc_3", thresholdValue: 900000, title: "Suite Upgrade", isUnlocked: false, icon: 'GEAR' },
        { id: "ms_pc_4", thresholdValue: 1200000, title: "Private Safari", isUnlocked: false, icon: 'LION' }
      ]
    },
    leaderboard: [
      { rank: 1, totalPolicyValue: 1250000, agent: { id: "u_501", displayName: "Evelyn Hart", region: "Pacific NW", isCurrentUser: false }, weeklyTrend: { direction: "UP", delta: 1, label: "Up 1" }, monthlyTrend: { direction: "UP", delta: 3, label: "Up 3" }, statusBadge: "HOT_STREAK" },
      { rank: 2, totalPolicyValue: 1180000, agent: { id: "u_482", displayName: "Noah Patel", region: "Great Lakes", isCurrentUser: false }, weeklyTrend: { direction: "STAGNANT", delta: 0, label: "Same" }, monthlyTrend: { direction: "UP", delta: 1, label: "Up 1" }, statusBadge: "STEADY" },
      { rank: 3, totalPolicyValue: 1095000, agent: { id: "u_474", displayName: "Camila Torres", region: "Southeast", isCurrentUser: false }, weeklyTrend: { direction: "DOWN", delta: 1, label: "Down 1" }, monthlyTrend: { direction: "DOWN", delta: 2, label: "Down 2" }, statusBadge: "COLD" },
      { rank: 4, totalPolicyValue: 950000, agent: { id: "u_123", displayName: "John Doe", region: "North East", isCurrentUser: true }, weeklyTrend: { direction: "UP", delta: 2, label: "Up 2" }, monthlyTrend: { direction: "UP", delta: 4, label: "Up 4" }, statusBadge: "CLIMBER" },
      { rank: 5, totalPolicyValue: 932000, agent: { id: "u_465", displayName: "Maya Sinclair", region: "Rockies", isCurrentUser: false }, weeklyTrend: { direction: "UP", delta: 1, label: "Up 1" }, monthlyTrend: { direction: "STAGNANT", delta: 0, label: "Same" }, statusBadge: "STEADY" },
      { rank: 6, totalPolicyValue: 870000, agent: { id: "u_459", displayName: "Daniel Cho", region: "Mid-Atlantic", isCurrentUser: false }, weeklyTrend: { direction: "DOWN", delta: 2, label: "Down 2" }, monthlyTrend: { direction: "DOWN", delta: 3, label: "Down 3" }, statusBadge: "COLD" },
      { rank: 7, totalPolicyValue: 845000, agent: { id: "u_462", displayName: "Priya Iyer", region: "Texas", isCurrentUser: false }, weeklyTrend: { direction: "UP", delta: 3, label: "Up 3" }, monthlyTrend: { direction: "UP", delta: 5, label: "Up 5" }, statusBadge: "CLIMBER" }
    ],
    summary: {
      totalRevenue: 7320000,
      participatingAgents: 98,
      projectedFinish: 9100000,
      topPerformer: "Evelyn Hart"
    }
  }
};

const DEFAULT_CAMPAIGN_ID = CAMPAIGNS[0].id;

const resolveDataset = (campaignId: IncentiveCampaign['id']) =>
  CAMPAIGN_DATA[campaignId] ?? CAMPAIGN_DATA[DEFAULT_CAMPAIGN_ID];

export const getCampaignTrek = (campaignId: IncentiveCampaign['id']): TrekProgress => {
  return resolveDataset(campaignId).trek;
};

export const getCampaignLeaderboard = (campaignId: IncentiveCampaign['id'], masked: boolean): LeaderboardRow[] => {
  const rows = resolveDataset(campaignId).leaderboard;
  if (!masked) {
    return rows;
  }

  return rows
    .map(row => {
      if (row.agent.isCurrentUser) return row;
      return {
        ...row,
        agent: { ...row.agent, displayName: "****", region: "Unknown" }
      };
    })
    .slice(0, 5);
};

export const getCampaignSummary = (campaignId: IncentiveCampaign['id']): CampaignSummary => {
  return resolveDataset(campaignId).summary;
};