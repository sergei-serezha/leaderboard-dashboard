// src/App.tsx
import { useState } from 'react';
import { Trophy, TrendingUp, TrendingDown, Minus, Map, Lock, Plane, Briefcase } from 'lucide-react';
import { CAMPAIGNS, getCampaignTrek, getCampaignLeaderboard, getCampaignSummary } from './data';
import type { RankTrend, LeaderboardRow, TrekProgress } from './types';

// --- COMPONENTS ---

const formatCurrency = (val: number) => 
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

const TrendIndicator = ({ trend }: { trend: RankTrend }) => {
  if (trend.direction === 'UP') return <span className="flex items-center text-emerald-500 text-xs font-medium"><TrendingUp size={14} className="mr-1" /> {trend.delta}</span>;
  if (trend.direction === 'DOWN') return <span className="flex items-center text-rose-500 text-xs font-medium"><TrendingDown size={14} className="mr-1" /> {trend.delta}</span>;
  return <span className="flex items-center text-slate-400 text-xs font-medium"><Minus size={14} className="mr-1" /> -</span>;
};

const StatusBadge = ({ status }: { status: LeaderboardRow['statusBadge'] }) => {
  const styles = {
    HOT_STREAK: "bg-orange-100 text-orange-700 border-orange-200",
    CLIMBER: "bg-emerald-100 text-emerald-700 border-emerald-200",
    COLD: "bg-slate-100 text-slate-500 border-slate-200",
    STEADY: "bg-blue-50 text-blue-600 border-blue-200"
  };
  const labels = { HOT_STREAK: "On Fire 🔥", CLIMBER: "Climbing 🚀", COLD: "At Risk ❄️", STEADY: "Steady ⚓" };
  
  return <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold border ${styles[status]}`}>{labels[status]}</span>;
};

const LeaderboardTable = ({ data, isMasked, showCurrentUserTag = true }: { data: LeaderboardRow[], isMasked: boolean, showCurrentUserTag?: boolean }) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
      <h3 className="font-semibold text-slate-800 flex items-center gap-2">
        <Trophy size={18} className="text-amber-500" /> 
        {isMasked ? "Your Position" : "Global Leaderboard"}
      </h3>
      {isMasked && <span className="text-xs text-slate-500 flex items-center gap-1"><Lock size={12} /> Competitor names hidden</span>}
    </div>
    <table className="w-full text-sm text-left">
      <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
        <tr>
          <th className="px-6 py-3 w-16 text-center">Rank</th>
          <th className="px-6 py-3">Agent</th>
          <th className="px-6 py-3 text-right">Policy Value</th>
          <th className="px-6 py-3 text-center">Weekly</th>
          <th className="px-6 py-3 text-center">Monthly</th>
          <th className="px-6 py-3 text-right">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.map((row) => (
          <tr key={row.rank} className={`hover:bg-slate-50 transition-colors ${row.agent.isCurrentUser ? "bg-amber-50/60 hover:bg-amber-50" : ""}`}>
            <td className="px-6 py-4 text-center font-bold text-slate-600">
              {row.rank === 1 ? '🥇' : row.rank === 2 ? '🥈' : row.rank === 3 ? '🥉' : row.rank}
            </td>
            <td className="px-6 py-4 font-medium text-slate-800">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${row.agent.isCurrentUser ? "bg-amber-500 text-white" : "bg-slate-200 text-slate-500"}`}>
                  {row.agent.isCurrentUser ? "JD" : "?"}
                </div>
                <div>
                  {row.agent.displayName}
                  {row.agent.isCurrentUser && showCurrentUserTag && (
                    <span className="ml-2 text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-bold">YOU</span>
                  )}
                  <div className="text-xs text-slate-400 font-normal">{row.agent.region}</div>
                </div>
              </div>
            </td>
            <td className="px-6 py-4 text-right font-bold text-slate-700">{formatCurrency(row.totalPolicyValue)}</td>
            <td className="px-6 py-4"><div className="flex justify-center"><TrendIndicator trend={row.weeklyTrend} /></div></td>
            <td className="px-6 py-4"><div className="flex justify-center"><TrendIndicator trend={row.monthlyTrend} /></div></td>
            <td className="px-6 py-4 text-right"><StatusBadge status={row.statusBadge} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const TrekMap = ({ trek, campaignName }: { trek: TrekProgress; campaignName: string }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden">
       {/* Background Decoration */}
       <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl -z-0 opacity-50 translate-x-1/3 -translate-y-1/3"></div>

      <div className="flex justify-between items-end mb-8 relative z-10">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Map size={20} className="text-amber-600" />
            {campaignName}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            You are <strong>{trek.percentComplete}%</strong> of the way to the finish line.
          </p>
        </div>
        <div className="text-right">
            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Projected Finish</div>
            <div className="text-xl font-bold text-emerald-600">{formatCurrency(trek.projectedFinishValue)}</div>
        </div>
      </div>

      <div className="relative pt-8 pb-4 px-4 z-10">
        <div className="h-3 bg-slate-100 rounded-full w-full absolute top-1/2 -translate-y-1/2 left-0 z-0"></div>
        <div className="h-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full absolute top-1/2 -translate-y-1/2 left-0 z-0 transition-all duration-1000" style={{ width: `${trek.percentComplete}%` }}></div>

        <div className="relative z-10 flex justify-between w-full">
            {trek.allMilestones.map((ms) => {
              const isPassed = trek.currentValue >= ms.thresholdValue;
              return (
                <div key={ms.id} className="flex flex-col items-center group cursor-pointer">
                  <div className={`w-10 h-10 rounded-full border-4 flex items-center justify-center transition-all duration-300 shadow-sm
                    ${isPassed ? 'bg-amber-500 border-white text-white scale-110' : 'bg-white border-slate-200 text-slate-300'}`}>
                    {ms.icon === 'LION' ? <Trophy size={16} /> : ms.icon === 'PLANE' ? <Plane size={16} /> : <Briefcase size={16} />}
                  </div>
                  <div className={`mt-3 text-xs font-bold text-center w-24 ${isPassed ? 'text-slate-800' : 'text-slate-400'}`}>
                    {ms.title}
                    <div className="text-[10px] font-normal opacity-75">{formatCurrency(ms.thresholdValue)}</div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [viewType, setViewType] = useState<'AGENT' | 'COMPANY'>('AGENT');
  const [activeCampaign, setActiveCampaign] = useState(CAMPAIGNS[0]);
  const isAgentView = viewType === 'AGENT';
  const trekData = getCampaignTrek(activeCampaign.id);
  const maskedLeaderboard = getCampaignLeaderboard(activeCampaign.id, true);
  const fullLeaderboard = getCampaignLeaderboard(activeCampaign.id, false);
  const companySummary = getCampaignSummary(activeCampaign.id);
  const currentUserRow = fullLeaderboard.find(row => row.agent.isCurrentUser);
  const userSales = currentUserRow?.totalPolicyValue ?? trekData.currentValue;
  const higherRankRow = currentUserRow && currentUserRow.rank > 1
    ? fullLeaderboard.find(row => row.rank === currentUserRow.rank - 1)
    : undefined;
  const toNextRank = higherRankRow ? Math.max(higherRankRow.totalPolicyValue - userSales, 0) : 0;
  const nextRankLabel = higherRankRow ? `beats #${higherRankRow.rank}` : 'top spot';
  
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      <nav className="bg-slate-900 text-white py-3 px-6 sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-slate-900">S</div>
                <span className="font-bold text-lg tracking-tight">Summit Incentives</span>
            </div>
            
            <div className="flex items-center gap-4">
                <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
                    <button onClick={() => setViewType('COMPANY')} className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${!isAgentView ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>Company Admin</button>
                    <button onClick={() => setViewType('AGENT')} className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${isAgentView ? 'bg-amber-500 text-slate-900 shadow' : 'text-slate-400 hover:text-white'}`}>Agent View</button>
                </div>
                <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-xs">{isAgentView ? "JD" : "AD"}</div>
            </div>
        </div>
      </nav>

      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Campaign:</label>
                <select 
                    className="bg-slate-50 border-slate-200 text-slate-700 text-sm font-semibold rounded-md py-1 px-2 focus:ring-2 focus:ring-amber-500 outline-none"
                    value={activeCampaign.id}
                    onChange={(e) => setActiveCampaign(CAMPAIGNS.find(c => c.id === e.target.value) || CAMPAIGNS[0])}
                >
                    {CAMPAIGNS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <span className="ml-2 px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full border border-emerald-200">ACTIVE</span>
            </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {isAgentView && (
            <>
                <div className="rounded-2xl p-8 text-white shadow-lg relative overflow-hidden" style={{ background: activeCampaign.theme.backgroundImageUrl }}>
                    <div className="relative z-10 max-w-2xl">
                        <h1 className="text-3xl font-bold mb-2">Keep pushing, John! 🦁</h1>
                        <p className="text-blue-100 text-lg mb-6 opacity-90">{activeCampaign.description}</p>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                                <div className="text-blue-200 text-xs font-bold uppercase mb-1">Your Sales</div>
                              <div className="text-2xl font-bold">{formatCurrency(userSales)}</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                                <div className="text-blue-200 text-xs font-bold uppercase mb-1">To Next Rank</div>
                              <div className="text-2xl font-bold text-amber-300">{formatCurrency(toNextRank)} <span className="text-[10px] text-white/70 ml-2 font-normal">{nextRankLabel}</span></div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                                <div className="text-blue-200 text-xs font-bold uppercase mb-1">Time Left</div>
                                <div className="text-2xl font-bold">14 Days</div>
                            </div>
                        </div>
                    </div>
                </div>
                <TrekMap trek={trekData} campaignName={activeCampaign.name} />
                <LeaderboardTable data={maskedLeaderboard} isMasked={true} />
            </>
        )}

        {!isAgentView && (
            <>
                <div className="grid grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"><div className="text-slate-400 text-xs font-bold uppercase mb-2">Total Revenue</div><div className="text-2xl font-bold text-slate-800">{formatCurrency(companySummary.totalRevenue)}</div></div>
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"><div className="text-slate-400 text-xs font-bold uppercase mb-2">Participating Agents</div><div className="text-2xl font-bold text-slate-800">{companySummary.participatingAgents.toLocaleString('en-US')}</div></div>
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"><div className="text-slate-400 text-xs font-bold uppercase mb-2">Top Performer</div><div className="text-2xl font-bold text-slate-800">{companySummary.topPerformer}</div></div>
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"><div className="text-slate-400 text-xs font-bold uppercase mb-2">Projected Finish</div><div className="text-2xl font-bold text-slate-800">{formatCurrency(companySummary.projectedFinish)}</div></div>
                </div>
                <LeaderboardTable data={fullLeaderboard} isMasked={false} showCurrentUserTag={false} />
            </>
        )}
      </main>
    </div>
  );
}