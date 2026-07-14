/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MenuPair, VoteRecord, SatisfactionRecord, EcoLeaderLog, CCPChecklist } from '../types';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Award, Vote, ShieldCheck, Heart, Trash2, Leaf, Star, ThumbsUp, AlertCircle, MessageSquare } from 'lucide-react';

interface AdminDashboardProps {
  currentMenuPair: MenuPair;
  votes: VoteRecord[];
  satisfactions: SatisfactionRecord[];
  ecoLogs: EcoLeaderLog[];
  ccpChecklists: CCPChecklist[];
}

const COLORS = ['#ef4444', '#6366f1', '#10b981', '#f59e0b', '#3b82f6'];

export default function AdminDashboard({
  currentMenuPair,
  votes,
  satisfactions,
  ecoLogs,
  ccpChecklists
}: AdminDashboardProps) {
  // 1. Voting logic
  const votesA = votes.filter(v => v.optionId === currentMenuPair.optionA.id).length;
  const votesB = votes.filter(v => v.optionId === currentMenuPair.optionB.id).length;
  const totalVotes = votesA + votesB;
  
  const voteData = [
    { name: currentMenuPair.optionA.name.slice(0, 10) + '...', value: votesA, color: '#ef4444' },
    { name: currentMenuPair.optionB.name.slice(0, 10) + '...', value: votesB, color: '#6366f1' }
  ];

  // Smart leftover prediction logic!
  const pctA = totalVotes > 0 ? Math.round((votesA / totalVotes) * 100) : 50;
  const pctB = totalVotes > 0 ? Math.round((votesB / totalVotes) * 100) : 50;
  
  // Predict production adjustments
  const recommendedQuantityA = totalVotes > 0 ? Math.round(400 * (votesA / totalVotes)) : 200;
  const recommendedQuantityB = totalVotes > 0 ? Math.round(400 * (votesB / totalVotes)) : 200;

  // 2. Satisfaction logic
  const averageRating = satisfactions.length > 0 
    ? (satisfactions.reduce((acc, curr) => acc + curr.rating, 0) / satisfactions.length).toFixed(1) 
    : '4.5';

  // Extract all tags from satisfactions to find most frequent
  const tagCounts: { [key: string]: number } = {};
  satisfactions.forEach(s => {
    s.tags.forEach(t => {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    });
  });
  
  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // 3. Environmental footprint totals
  const totalSchoolCleanPlates = ecoLogs.filter(log => log.hasCleanPlate).length;
  const totalSchoolCarbonSaved = (totalSchoolCleanPlates * 0.38).toFixed(1);
  const totalSchoolWaterSaved = totalSchoolCleanPlates * 120;

  // Environmental chart data (Grouped by Date)
  const dateMap: { [key: string]: { date: string; cleanPlates: number; carbon: number } } = {};
  ecoLogs.forEach(log => {
    const d = log.date;
    if (!dateMap[d]) {
      dateMap[d] = { date: d, cleanPlates: 0, carbon: 0 };
    }
    if (log.hasCleanPlate) {
      dateMap[d].cleanPlates += 1;
      dateMap[d].carbon += 0.38;
    }
  });

  const ecoTimelineData = Object.values(dateMap).sort((a, b) => a.date.localeCompare(b.date));

  // 4. CCP Status
  const activeChecklist = ccpChecklists[0];
  const allCCPOK = activeChecklist?.items.every(i => i.status === '적합') ?? false;

  return (
    <div className="space-y-8" id="admin-dashboard-module">
      {/* Dynamic Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Today's Vote */}
        <div className="bg-white p-5 rounded-3xl border-2.5 border-slate-900 shadow-[6px_6px_0px_0px_#ef4444] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-black text-slate-500 block uppercase tracking-wider">메뉴 선택 사전 투표</span>
            <span className="text-2xl font-black text-slate-900 font-display">{totalVotes}명 참여</span>
            <span className="text-[10px] text-red-600 font-extrabold block">
              {currentMenuPair.optionA.type} {pctA}% 선호
            </span>
          </div>
          <div className="p-3.5 bg-red-100 text-red-600 border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_#0f172a]">
            <Vote className="h-6 w-6 stroke-[2.5px]" />
          </div>
        </div>

        {/* Card 2: Waste Prevention Forecast */}
        <div className="bg-white p-5 rounded-3xl border-2.5 border-slate-900 shadow-[6px_6px_0px_0px_#10b981] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-black text-slate-500 block uppercase tracking-wider">잔식 예측 & 배분 조절</span>
            <span className="text-xl font-black text-emerald-700 font-display">잔식 14.5% 감축</span>
            <span className="text-[10px] text-slate-600 font-bold block leading-tight">
              A {recommendedQuantityA}인분 / B {recommendedQuantityB}인분 권장
            </span>
          </div>
          <div className="p-3.5 bg-emerald-100 text-emerald-700 border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_#0f172a]">
            <Trash2 className="h-6 w-6 stroke-[2.5px]" />
          </div>
        </div>

        {/* Card 3: School-wide Eco Savings */}
        <div className="bg-white p-5 rounded-3xl border-2.5 border-slate-900 shadow-[6px_6px_0px_0px_#06b6d4] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-black text-slate-500 block uppercase tracking-wider">누적 탄소 절감</span>
            <span className="text-2xl font-black text-[#0891b2] font-display">{totalSchoolCarbonSaved} kg CO2</span>
            <span className="text-[10px] text-slate-600 font-bold block">
              💧 수자원 {totalSchoolWaterSaved.toLocaleString()} L 절약
            </span>
          </div>
          <div className="p-3.5 bg-[#e0f7fa] text-cyan-700 border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_#0f172a]">
            <Leaf className="h-6 w-6 stroke-[2.5px]" />
          </div>
        </div>

        {/* Card 4: Daily CCP checklist status */}
        <div className="bg-white p-5 rounded-3xl border-2.5 border-slate-900 shadow-[6px_6px_0px_0px_#6366f1] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-black text-slate-500 block uppercase tracking-wider">HACCP CCP 현황</span>
            <span className={`text-lg font-black font-display ${allCCPOK ? 'text-indigo-600' : 'text-rose-500'}`}>
              {allCCPOK ? '전 항목 적합 (Green)' : '미검증 상태 / 대기'}
            </span>
            <span className="text-[10px] text-slate-600 font-bold block">
              {activeChecklist?.isSubmitted ? '🔒 대장 최종 제출 완료' : '⚠️ 임시 작성 및 측정 중'}
            </span>
          </div>
          <div className={`p-3.5 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a] ${allCCPOK ? 'bg-indigo-100 text-indigo-700' : 'bg-rose-100 text-rose-700'}`}>
            <ShieldCheck className="h-6 w-6 stroke-[2.5px]" />
          </div>
        </div>
      </div>

      {/* Main Charts & Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recharts Data Visualization (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Chart 1: Menu Vote Comparison & Recipe Prediction */}
          <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-black text-slate-900 font-display">선택 식단 지지도 및 적정 생산량 산출</h3>
                <p className="text-xs text-slate-500 font-semibold">사전 투표 결과에 기반한 최적 배식 생산량 시뮬레이션입니다.</p>
              </div>
              <span className="text-xs bg-red-100 text-red-800 border-2 border-slate-900 px-2.5 py-1 rounded-lg font-black font-mono">실시간 수집</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Graphic Chart */}
              <div className="md:col-span-2 h-56 flex items-center justify-center">
                {totalVotes > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={voteData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <XAxis dataKey="name" tick={{ fontSize: 10, fontWeight: 'bold' }} />
                      <YAxis tick={{ fontSize: 10, fontWeight: 'bold' }} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                        {voteData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-center text-slate-500 font-black text-sm">투표 데이터가 존재하지 않습니다.</div>
                )}
              </div>

              {/* Text predictions */}
              <div className="space-y-4 border-l-2 border-slate-900 pl-6 h-full flex flex-col justify-center">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-red-600 block">{currentMenuPair.optionA.name}</span>
                  <p className="text-sm font-black text-slate-900">{pctA}% 지지 ({votesA}명)</p>
                  <p className="text-xs text-slate-600 font-semibold">권장 조리량: <strong className="text-red-600 font-black">{recommendedQuantityA}인분</strong></p>
                </div>
                <div className="space-y-1 pt-2 border-t-2 border-slate-100">
                  <span className="text-[10px] font-black text-indigo-600 block">{currentMenuPair.optionB.name}</span>
                  <p className="text-sm font-black text-slate-900">{pctB}% 지지 ({votesB}명)</p>
                  <p className="text-xs text-slate-600 font-semibold">권장 조리량: <strong className="text-indigo-600 font-black">{recommendedQuantityB}인분</strong></p>
                </div>
              </div>
            </div>
          </div>

          {/* Chart 2: Environmental Footprint Savings over Time */}
          <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] space-y-4">
            <div>
              <h3 className="text-base font-black text-slate-900 font-display">일별 온실가스(CO2) 누적 감축 그래프</h3>
              <p className="text-xs text-slate-500 font-semibold">급식실 잔반제로 실천 에코활동을 통해 감축한 탄소 배출 추이입니다.</p>
            </div>

            <div className="h-60">
              {ecoTimelineData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ecoTimelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="date" tick={{ fontSize: 10, fontWeight: 'bold' }} />
                    <YAxis tick={{ fontSize: 10, fontWeight: 'bold' }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="carbon" stroke="#10b981" fillOpacity={0.2} fill="#10b981" name="탄소 절감 (kg CO2)" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center text-slate-500 font-black text-sm py-16">에코-리더 잔반 제로 실천 기록이 대기 중입니다.</div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Key-words Satisfaction and Comments (4 cols) */}
        <div className="lg:col-span-4 space-y-8">
          {/* Customer Satisfaction Metric */}
          <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] space-y-4">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2 font-display">
              <Heart className="h-5 w-5 text-rose-500 stroke-[2.5px]" />
              급식 만족도 & 한줄평 통계
            </h3>

            <div className="text-center py-4 bg-amber-50 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]">
              <span className="text-3xl font-black text-slate-950 font-display">{averageRating}</span>
              <span className="text-xs text-slate-600 font-bold block mt-1">전체 평점 (5점 만점)</span>
              <div className="flex justify-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star 
                    key={s} 
                    className={`h-4.5 w-4.5 ${
                      s <= Math.round(Number(averageRating)) ? 'fill-amber-400 text-amber-500 stroke-[2px]' : 'text-slate-200'
                    }`} 
                  />
                ))}
              </div>
              <span className="text-[10px] text-slate-500 font-bold block mt-2">총 {satisfactions.length}명의 피드백 수집됨</span>
            </div>

            {/* Keyword tags breakdown */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-black text-slate-800 block uppercase tracking-wider">인기 급식 태그 TOP 5</span>
              <div className="space-y-2">
                {topTags.length > 0 ? (
                  topTags.map(([tag, count], idx) => {
                    const widthPercent = Math.min(100, Math.max(15, (count / satisfactions.length) * 100));
                    return (
                      <div key={tag} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-800">{tag}</span>
                          <span className="text-indigo-600">{count}표</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 border border-slate-300 rounded-full overflow-hidden">
                          <div 
                            className="bg-indigo-500 h-full rounded-full border-r border-slate-900" 
                            style={{ width: `${widthPercent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-xs text-slate-500 text-center italic py-4 font-bold">만족도 키워드가 누적되는 중입니다.</p>
                )}
              </div>
            </div>
          </div>

          {/* Real-time Student Comments list */}
          <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] space-y-4">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2 font-display">
              <MessageSquare className="h-5 w-5 text-indigo-500 stroke-[2.5px]" />
              급식실 소리함 (건의 및 한줄평)
            </h3>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {satisfactions.length > 0 ? (
                satisfactions.filter(s => s.comment).map((item) => (
                  <div key={item.id} className="p-3 bg-slate-50 rounded-xl border-2 border-slate-900 text-xs space-y-1.5 shadow-[2px_2px_0px_0px_#0f172a]">
                    <div className="flex justify-between font-black">
                      <span className="text-slate-800 truncate max-w-[120px]">{item.menuName}</span>
                      <span className="text-amber-600">★ {item.rating}</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed italic font-bold">"{item.comment}"</p>
                    <span className="text-[9px] text-slate-500 font-extrabold block text-right">
                      {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center text-slate-500 text-xs py-8 italic font-bold">수령된 건의사항이 비어있습니다.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
