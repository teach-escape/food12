/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MenuPair, VoteRecord, SatisfactionRecord, EcoLeaderLog, CCPChecklist, ClassroomEcoRank } from './types';
import { 
  SAMPLE_MENU_PAIRS, 
  INITIAL_ECO_LOGS, 
  INITIAL_CLASSROOM_RANKS, 
  INITIAL_CCP_TEMPLATE 
} from './data';
import StudentPick from './components/StudentPick';
import StudentEco from './components/StudentEco';
import KitchenCCP from './components/KitchenCCP';
import AdminDashboard from './components/AdminDashboard';
import { 
  Vote, 
  Leaf, 
  ShieldCheck, 
  BarChart3, 
  Sparkles, 
  GraduationCap, 
  UtensilsCrossed 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // --- Active Tab State ---
  const [activeTab, setActiveTab] = useState<'student-pick' | 'student-eco' | 'kitchen-ccp' | 'admin-dash'>('student-pick');

  // --- Core Shared States ---
  const [currentMenuPairIndex, setCurrentMenuPairIndex] = useState<number>(0);
  const currentMenuPair = SAMPLE_MENU_PAIRS[currentMenuPairIndex];
  const [votes, setVotes] = useState<VoteRecord[]>([]);
  const [satisfactions, setSatisfactions] = useState<SatisfactionRecord[]>([]);
  const [ecoLogs, setEcoLogs] = useState<EcoLeaderLog[]>([]);
  const [classroomRanks, setClassroomRanks] = useState<ClassroomEcoRank[]>([]);
  const [ccpChecklists, setCcpChecklists] = useState<CCPChecklist[]>([]);

  // --- Load Initial State from LocalStorage or Defaults ---
  useEffect(() => {
    // 1. Votes
    const savedVotes = localStorage.getItem('sm_votes');
    if (savedVotes) {
      setVotes(JSON.parse(savedVotes));
    } else {
      // Seed some starting votes
      const initialVotes: VoteRecord[] = [
        { date: '2026-07-14', optionId: 'opt-a-1', studentId: 'std-1', timestamp: new Date().toISOString() },
        { date: '2026-07-14', optionId: 'opt-a-1', studentId: 'std-2', timestamp: new Date().toISOString() },
        { date: '2026-07-14', optionId: 'opt-b-1', studentId: 'std-3', timestamp: new Date().toISOString() },
        { date: '2026-07-14', optionId: 'opt-b-1', studentId: 'std-4', timestamp: new Date().toISOString() },
        { date: '2026-07-14', optionId: 'opt-a-1', studentId: 'std-5', timestamp: new Date().toISOString() },
      ];
      setVotes(initialVotes);
      localStorage.setItem('sm_votes', JSON.stringify(initialVotes));
    }

    // 2. Satisfactions
    const savedSatisfactions = localStorage.getItem('sm_satisfactions');
    if (savedSatisfactions) {
      setSatisfactions(JSON.parse(savedSatisfactions));
    } else {
      // Seed starting satisfactions
      const initialSatisfactions: SatisfactionRecord[] = [
        { id: 'sat-1', date: '2026-07-13', rating: 5, tags: ['간이 아주 딱 맞아요', '양이 엄청 푸짐해요'], comment: '고기가 정말 촉촉하고 소스가 훌륭했어요!', timestamp: new Date().toISOString(), menuName: '치즈 불닭갈비' },
        { id: 'sat-2', date: '2026-07-13', rating: 4, tags: ['바삭함이 최고예요'], comment: '가라아게가 식어도 바삭해서 좋았습니다.', timestamp: new Date().toISOString(), menuName: '치즈 불닭갈비' },
        { id: 'sat-3', date: '2026-07-13', rating: 3, tags: ['저한테는 조금 매워요'], comment: '살짝 매웠지만 치즈가 있어서 다 먹었어요.', timestamp: new Date().toISOString(), menuName: '치즈 불닭갈비' },
      ];
      setSatisfactions(initialSatisfactions);
      localStorage.setItem('sm_satisfactions', JSON.stringify(initialSatisfactions));
    }

    // 3. Eco Logs
    const savedEcoLogs = localStorage.getItem('sm_eco_logs');
    if (savedEcoLogs) {
      setEcoLogs(JSON.parse(savedEcoLogs));
    } else {
      setEcoLogs(INITIAL_ECO_LOGS);
      localStorage.setItem('sm_eco_logs', JSON.stringify(INITIAL_ECO_LOGS));
    }

    // 4. Classroom Ranks
    const savedRanks = localStorage.getItem('sm_classroom_ranks');
    if (savedRanks) {
      setClassroomRanks(JSON.parse(savedRanks));
    } else {
      setClassroomRanks(INITIAL_CLASSROOM_RANKS);
      localStorage.setItem('sm_classroom_ranks', JSON.stringify(INITIAL_CLASSROOM_RANKS));
    }

    // 5. CCP Checklists
    const savedCCP = localStorage.getItem('sm_ccp_checklists');
    if (savedCCP) {
      setCcpChecklists(JSON.parse(savedCCP));
    } else {
      const templateList = [INITIAL_CCP_TEMPLATE];
      setCcpChecklists(templateList);
      localStorage.setItem('sm_ccp_checklists', JSON.stringify(templateList));
    }
  }, []);

  // --- State Updates Syncing to LocalStorage ---
  const handleVote = (optionId: string) => {
    const newVote: VoteRecord = {
      date: currentMenuPair.date,
      optionId,
      studentId: 'std-curr-user', // Current simulated user
      timestamp: new Date().toISOString()
    };
    const updatedVotes = [...votes.filter(v => v.studentId !== 'std-curr-user'), newVote];
    setVotes(updatedVotes);
    localStorage.setItem('sm_votes', JSON.stringify(updatedVotes));
  };

  const handleAddSatisfaction = (rating: number, tags: string[], comment: string, menuName: string) => {
    const newRecord: SatisfactionRecord = {
      id: `sat-${Date.now()}`,
      date: currentMenuPair.date,
      rating,
      tags,
      comment,
      timestamp: new Date().toISOString(),
      menuName
    };
    const updated = [newRecord, ...satisfactions];
    setSatisfactions(updated);
    localStorage.setItem('sm_satisfactions', JSON.stringify(updated));
  };

  const handleAddEcoLog = (studentName: string, grade: number, classNo: number, hasCleanPlate: boolean) => {
    const newLog: EcoLeaderLog = {
      id: `eco-${Date.now()}`,
      studentName,
      grade,
      classNo,
      date: currentMenuPair.date,
      hasCleanPlate,
      carbonSaved: hasCleanPlate ? 0.38 : 0,
      waterSaved: hasCleanPlate ? 120 : 0,
      timestamp: new Date().toISOString()
    };
    const updated = [newLog, ...ecoLogs];
    setEcoLogs(updated);
    localStorage.setItem('sm_eco_logs', JSON.stringify(updated));

    // Update Classroom Ranks dynamically as well!
    const targetClass = `${grade}학년 ${classNo}반`;
    const updatedRanks = classroomRanks.map(rank => {
      if (rank.gradeClass === targetClass) {
        return {
          ...rank,
          cleanPlateCount: hasCleanPlate ? rank.cleanPlateCount + 1 : rank.cleanPlateCount,
          carbonSaved: hasCleanPlate ? rank.carbonSaved + 0.38 : rank.carbonSaved,
          participationRate: Math.min(100, rank.participationRate + 2)
        };
      }
      return rank;
    });

    // If class was not in ranking list, append it
    const classExists = classroomRanks.some(r => r.gradeClass === targetClass);
    if (!classExists && hasCleanPlate) {
      updatedRanks.push({
        gradeClass: targetClass,
        cleanPlateCount: 1,
        carbonSaved: 0.38,
        participationRate: 15
      });
    }

    // Sort ranks by carbonSaved desc
    const sortedRanks = updatedRanks.sort((a, b) => b.carbonSaved - a.carbonSaved);
    setClassroomRanks(sortedRanks);
    localStorage.setItem('sm_classroom_ranks', JSON.stringify(sortedRanks));
  };

  const handleUpdateChecklist = (updatedChecklist: CCPChecklist) => {
    const updatedList = ccpChecklists.map(ccp => {
      if (ccp.id === updatedChecklist.id) {
        return updatedChecklist;
      }
      return ccp;
    });
    setCcpChecklists(updatedList);
    localStorage.setItem('sm_ccp_checklists', JSON.stringify(updatedList));
  };

  const handleAddChecklist = (date: string, writer: string, items: any[]) => {
    const newChecklist: CCPChecklist = {
      id: `ccp-${Date.now()}`,
      date,
      writer,
      items,
      isSubmitted: false
    };
    const updatedList = [newChecklist, ...ccpChecklists];
    setCcpChecklists(updatedList);
    localStorage.setItem('sm_ccp_checklists', JSON.stringify(updatedList));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col antialiased">
      {/* Top Brand Banner Header */}
      <header className="bg-white border-b-4 border-slate-900 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            {/* Logo and metadata info */}
            <div className="flex items-center gap-3">
              <div className="bg-slate-900 text-white p-3 rounded-2xl border-2.5 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a]">
                <UtensilsCrossed className="h-6 w-6 text-yellow-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-black tracking-tight text-slate-900 font-display">
                    스마트 에코 급식 포털
                  </h1>
                  <span className="text-[10px] font-bold bg-yellow-300 text-slate-900 px-2.5 py-0.5 rounded-full border-2 border-slate-900 font-mono">
                    Eco & Smart Meal
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  부산광역시교육청 친환경 급식 관리·탄소 제로 실천 시스템 (예원고등학교)
                </p>
              </div>
            </div>

            {/* Quick counters in the header */}
            <div className="flex items-center gap-4 bg-[#f8fafc] p-2.5 rounded-2xl border-2.5 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] text-xs">
              <div className="px-3 border-r-2 border-slate-900 text-left">
                <span className="text-slate-500 block font-bold text-[10px] uppercase tracking-wider">잔반제로 실천단</span>
                <span className="font-extrabold text-emerald-600">🌳 {ecoLogs.length}건 기록</span>
              </div>
              <div className="px-3 text-left">
                <span className="text-slate-500 block font-bold text-[10px] uppercase tracking-wider">선택 식단 선호도</span>
                <span className="font-extrabold text-indigo-600">👍 A선택 {votes.filter(v => v.optionId === currentMenuPair.optionA.id).length}명</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="border-t-2 border-slate-900 bg-slate-50/50 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-3 py-1 overflow-x-auto" aria-label="Tabs">
              {[
                { id: 'student-pick', name: '[학생용] 오늘의 픽', icon: Vote, color: 'text-orange-500' },
                { id: 'student-eco', name: '[교육용] 에코-리더', icon: Leaf, color: 'text-emerald-500' },
                { id: 'kitchen-ccp', name: '[조리원용] 스마트 CCP', icon: ShieldCheck, color: 'text-indigo-500' },
                { id: 'admin-dash', name: '[관리자] 종합 분석 현황', icon: BarChart3, color: 'text-amber-500' },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                const IconComp = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                      isActive 
                        ? 'bg-slate-900 text-white border-2.5 border-slate-900 rounded-2xl py-2.5 px-4 shadow-none translate-x-[2px] translate-y-[2px]' 
                        : 'bg-white text-slate-800 border-2.5 border-slate-900 rounded-2xl py-2.5 px-4 shadow-[3px_3px_0px_0px_#0f172a] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#0f172a]'
                    }`}
                  >
                    <IconComp className={`h-4.5 w-4.5 ${isActive ? 'text-yellow-300' : tab.color}`} />
                    {tab.name}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 7일간의 에코 식단 주간 캘린더 선택기 */}
        {(activeTab === 'student-pick' || activeTab === 'admin-dash') && (
          <div className="mb-8 bg-white p-5 rounded-3xl border-2.5 border-slate-900 shadow-[6px_6px_0px_0px_#0f172a] space-y-3">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
              <div>
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 font-display">
                  <Sparkles className="h-4.5 w-4.5 text-indigo-500" />
                  📅 7일간의 다채로운 에코 식단표
                </h3>
                <p className="text-[11px] text-slate-500 font-bold">원하는 날짜를 클릭하여 다채로운 메뉴를 살펴보고 선호도 사전 투표에 참여해 보세요!</p>
              </div>
              <div className="text-[10px] font-extrabold text-indigo-700 bg-indigo-50 border-2 border-slate-900 px-2.5 py-1 rounded-lg w-fit">
                현재 선택: {currentMenuPair.date}
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {SAMPLE_MENU_PAIRS.map((pair, idx) => {
                const isSelected = currentMenuPairIndex === idx;
                const daysOfWeek = ['일', '월', '화', '수', '목', '금', '토'];
                const dateObj = new Date(pair.date);
                const dayName = daysOfWeek[dateObj.getDay()];
                const userVoted = votes.some(v => v.date === pair.date && v.studentId === 'std-curr-user');

                return (
                  <button
                    key={pair.date}
                    onClick={() => setCurrentMenuPairIndex(idx)}
                    className={`flex flex-col items-center justify-between p-3 rounded-2xl border-2 transition-all cursor-pointer text-center relative ${
                      isSelected
                        ? 'border-slate-900 bg-indigo-50 shadow-[3px_3px_0px_0px_#6366f1] translate-x-[-1px] translate-y-[-1px]'
                        : 'border-slate-200 bg-white hover:border-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xl mb-1">{pair.optionA.imageUrl}</div>
                    <div className="text-[10px] font-black text-slate-400 font-mono leading-none">{pair.date.slice(5)}</div>
                    <div className="text-xs font-black text-slate-900 mt-1 font-display">
                      {dayName}요일
                      {pair.date === '2026-07-15' && <span className="text-emerald-600 text-[9px] block font-mono">수다날</span>}
                      {pair.date === '2026-07-18' && <span className="text-indigo-600 text-[9px] block font-mono font-black">에코🌱</span>}
                    </div>
                    {userVoted && (
                      <span className="absolute top-1 right-1 text-[9px] font-black text-emerald-700 bg-emerald-50 border border-emerald-300 px-1 rounded-md">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'student-pick' && (
              <StudentPick
                currentMenuPair={currentMenuPair}
                votes={votes}
                onVote={handleVote}
                onAddSatisfaction={handleAddSatisfaction}
              />
            )}

            {activeTab === 'student-eco' && (
              <StudentEco
                ecoLogs={ecoLogs}
                classroomRanks={classroomRanks}
                onAddEcoLog={handleAddEcoLog}
              />
            )}

            {activeTab === 'kitchen-ccp' && (
              <KitchenCCP
                ccpChecklists={ccpChecklists}
                onUpdateChecklist={handleUpdateChecklist}
                onAddChecklist={handleAddChecklist}
              />
            )}

            {activeTab === 'admin-dash' && (
              <AdminDashboard
                currentMenuPair={currentMenuPair}
                votes={votes}
                satisfactions={satisfactions}
                ecoLogs={ecoLogs}
                ccpChecklists={ccpChecklists}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-400 space-y-2">
          <p>
            본 플랫폼은 교육용 및 조리 종사원의 보조 업무를 위한 모의 관리 및 실천 모니터링 시스템입니다.
          </p>
          <p>© 2026 Eco & Smart Meal Applet. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
