/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EcoLeaderLog, ClassroomEcoRank } from '../types';
import { Leaf, Award, Trophy, Trash2, Globe, Flame, Calendar, Plus, Users, Droplets } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StudentEcoProps {
  ecoLogs: EcoLeaderLog[];
  classroomRanks: ClassroomEcoRank[];
  onAddEcoLog: (studentName: string, grade: number, classNo: number, hasCleanPlate: boolean) => void;
}

export default function StudentEco({
  ecoLogs,
  classroomRanks,
  onAddEcoLog
}: StudentEcoProps) {
  const [studentName, setStudentName] = useState('홍길동');
  const [grade, setGrade] = useState<number>(1);
  const [classNo, setClassNo] = useState<number>(3);
  const [hasCleanPlate, setHasCleanPlate] = useState(true);
  const [loggedSuccessfully, setLoggedSuccessfully] = useState(false);

  // Stats computed from current user's simulated logs
  // Let's filter logs belonging to the simulated user "홍길동"
  const myLogs = ecoLogs.filter(log => log.studentName === studentName);
  const myCleanPlatesCount = myLogs.filter(log => log.hasCleanPlate).length;
  const totalCarbonSaved = myCleanPlatesCount * 0.38; // 0.38kg CO2 per plate
  const totalWaterSaved = myCleanPlatesCount * 120;   // 120L per plate
  const treeSavedFraction = (totalCarbonSaved / 6.6).toFixed(2); // A medium tree absorbs about 6.6kg CO2/year

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddEcoLog(studentName, grade, classNo, hasCleanPlate);
    setLoggedSuccessfully(true);
    setTimeout(() => {
      setLoggedSuccessfully(false);
    }, 4000);
  };

  // Badges calculation
  const badges = [
    { name: '🌱 에코 비기너', req: 1, desc: '잔반 제로 첫걸음마!', achieved: myCleanPlatesCount >= 1 },
    { name: '🌳 그린 가디언', req: 3, desc: '잔반 제로 3회 실천 달성', achieved: myCleanPlatesCount >= 3 },
    { name: '🦁 탄소 수호대', req: 5, desc: '잔반 제로 5회 실천 달성', achieved: myCleanPlatesCount >= 5 },
    { name: '🌎 지구 명예대장', req: 10, desc: '급식실 탄소 감축 최고 전사', achieved: myCleanPlatesCount >= 10 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="student-eco-module">
      {/* Logger Section (7 cols) */}
      <div className="lg:col-span-7 space-y-6">
        {/* Top Info Banner */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[6px_6px_0px_0px_#0f172a] space-y-2">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 animate-pulse text-emerald-100" />
            <h2 className="text-xl font-black tracking-tight font-display">수다날(수요일은 다 먹는 날) & 매일 탄소 줄이기</h2>
          </div>
          <p className="text-sm text-emerald-50 leading-relaxed font-medium">
            매일 잔반 통에 비워지는 음식은 심각한 온실가스 배출을 야기합니다. 오늘의 급식을 말끔히 해치우고 탄소 절감 인증서를 획득해 보세요!
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a]">
          <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2 font-display">
            <Plus className="h-5 w-5 text-emerald-500 stroke-[3px]" />
            오늘의 잔반 제로 실천 기록하기
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5" id="eco-record-form">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-black text-slate-700 block mb-1 uppercase">학생명</label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full text-sm p-3 border-2 border-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white font-bold"
                />
              </div>
              <div>
                <label className="text-xs font-black text-slate-700 block mb-1 uppercase">학년</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(Number(e.target.value))}
                  className="w-full text-sm p-3 border-2 border-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white font-bold cursor-pointer"
                >
                  <option value={1}>1학년</option>
                  <option value={2}>2학년</option>
                  <option value={3}>3학년</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-black text-slate-700 block mb-1 uppercase">반</label>
                <select
                  value={classNo}
                  onChange={(e) => setClassNo(Number(e.target.value))}
                  className="w-full text-sm p-3 border-2 border-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white font-bold cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map(c => (
                    <option key={c} value={c}>{c}반</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Toggle Status */}
            <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-900 flex items-center justify-between shadow-[3px_3px_0px_0px_#0f172a]">
              <div>
                <h4 className="text-sm font-black text-slate-900">오늘의 잔반 제로 실천 여부</h4>
                <p className="text-xs text-slate-500 font-medium">급식을 남김없이 전부 깨끗하게 먹었나요?</p>
              </div>
              <button
                type="button"
                onClick={() => setHasCleanPlate(!hasCleanPlate)}
                className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-slate-900 transition-colors duration-200 ease-in-out focus:outline-none ${
                  hasCleanPlate ? 'bg-emerald-400' : 'bg-slate-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white border-2 border-slate-900 shadow transition duration-200 ease-in-out ${
                    hasCleanPlate ? 'translate-x-[26px]' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Real-time preview of savings */}
            {hasCleanPlate && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#e8f5e9] p-4 rounded-2xl border-2 border-slate-900 grid grid-cols-2 gap-4 text-center shadow-[3px_3px_0px_0px_#0f172a]"
              >
                <div>
                  <span className="text-xs text-emerald-800 font-extrabold block">탄소(CO2) 감축량</span>
                  <span className="text-xl font-black text-emerald-900">🌿 +0.38 kg</span>
                </div>
                <div>
                  <span className="text-xs text-blue-800 font-extrabold block">가상 수자원 절약량</span>
                  <span className="text-xl font-black text-blue-900">💧 +120 L</span>
                </div>
              </motion.div>
            )}

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-black py-3.5 px-4 rounded-xl transition duration-200 flex items-center justify-center gap-2 text-sm bento-btn cursor-pointer"
              id="btn-log-eco"
            >
              <Leaf className="h-4 w-4" />
              나의 잔반 제로 기록 제출하기
            </button>
          </form>

          {/* Toast / Status animation */}
          <AnimatePresence>
            {loggedSuccessfully && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="mt-4 p-4 bg-teal-50 border-2.5 border-slate-900 rounded-2xl flex items-center gap-3 text-teal-900 shadow-[4px_4px_0px_0px_#0f172a]"
              >
                <div className="text-2xl">🌱</div>
                <div>
                  <p className="text-sm font-black">기록 제출 성공!</p>
                  <p className="text-xs text-teal-700 font-medium">
                    {hasCleanPlate 
                      ? '소중한 탄소 감축량이 내 계정에 정상 누적되었습니다. 최고예요!' 
                      : '정직한 실천을 기록해주셔서 감사해요! 다음 급식에는 꼭 잔반 제로에 성공해보세요.'}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Badges Container */}
        <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 font-display">
              <Award className="h-5 w-5 text-amber-500 stroke-[2.5px]" />
              {studentName} 에코-리더 명예 뱃지목록
            </h3>
            <span className="text-xs font-black text-slate-800 bg-yellow-100 border-2 border-slate-900 px-3 py-1 rounded-full font-mono">
              완판 기록: {myCleanPlatesCount}회
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {badges.map((badge, idx) => (
              <div 
                key={idx}
                className={`p-4 rounded-2xl border-2 text-center flex flex-col justify-between h-32 transition-all cursor-pointer ${
                  badge.achieved 
                    ? 'bg-[#fffbeb] border-slate-900 text-slate-900 shadow-[3px_3px_0px_0px_#0f172a] hover:translate-y-[-1px]' 
                    : 'bg-slate-50 border-slate-300 text-slate-400 opacity-60'
                }`}
              >
                <span className={`text-xs font-black block ${badge.achieved ? 'text-amber-800 font-extrabold' : 'text-slate-400'}`}>
                  {badge.name.split(' ')[1]}
                </span>
                <span className="text-2xl my-1">{badge.name.split(' ')[0]}</span>
                <span className="text-[10px] leading-tight text-slate-600 font-semibold">
                  {badge.achieved ? badge.desc : `필요 횟수: ${badge.req}회`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats and Leaderboard Sidebar (5 cols) */}
      <div className="lg:col-span-5 space-y-6">
        {/* Personal Ecological footprint metrics card */}
        <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] space-y-6">
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 font-display">
            <Globe className="h-5 w-5 text-indigo-500 stroke-[2.5px]" />
            나의 환경 영향력 수치
          </h3>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-2 sm:items-center justify-between p-4 bg-slate-50 border-2 border-slate-900 rounded-2xl shadow-[3px_3px_0px_0px_#0f172a]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#e8f5e9] text-emerald-700 border border-emerald-300 rounded-xl">
                  <Leaf className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-bold">탄소 배출 절감</span>
                  <span className="text-base font-black text-slate-950">{totalCarbonSaved.toFixed(2)} kg CO2</span>
                </div>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-1 rounded-lg font-black uppercase font-mono">
                소나무 {treeSavedFraction}그루 효과
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:items-center justify-between p-4 bg-slate-50 border-2 border-slate-900 rounded-2xl shadow-[3px_3px_0px_0px_#0f172a]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#e3f2fd] text-blue-700 border border-blue-200 rounded-xl">
                  <Droplets className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-bold">아낀 가상수 수자원</span>
                  <span className="text-base font-black text-slate-950">{totalWaterSaved} L</span>
                </div>
              </div>
              <span className="text-[10px] bg-blue-100 text-blue-800 border border-blue-200 px-2 py-1 rounded-lg font-black uppercase font-mono">
                욕조 {Math.round(totalWaterSaved / 150)}개 분량
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Class Leaderboard */}
        <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] space-y-4">
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 font-display">
            <Trophy className="h-5 w-5 text-amber-500 stroke-[2.5px]" />
            실시간 반별 랭킹 (에코-리더 클래스)
          </h3>
          <p className="text-xs text-slate-600 font-bold">
            급식 후 완판 실천율과 누적 에코 참여 건수가 높은 최우수 환경 실천 학급 현황입니다.
          </p>

          <div className="space-y-3">
            {classroomRanks.map((rank, idx) => {
              const placeColor = idx === 0 ? 'text-amber-500 font-black' : idx === 1 ? 'text-slate-500 font-black' : idx === 2 ? 'text-amber-800 font-black' : 'text-slate-400';
              return (
                <div 
                  key={idx}
                  className="flex items-center justify-between p-3.5 border-2 border-slate-900 hover:bg-slate-50/50 rounded-xl transition duration-150 shadow-[2px_2px_0px_0px_#0f172a] bg-white"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-5 text-center text-sm font-mono ${placeColor}`}>
                      {idx + 1}
                    </span>
                    <div>
                      <span className="text-sm font-black text-slate-950">{rank.gradeClass}</span>
                      <span className="text-[10px] text-slate-500 block font-bold">완판 실천 참여율 {rank.participationRate}%</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-emerald-600 block">🌿 {rank.carbonSaved.toFixed(2)} kg CO2</span>
                    <span className="text-[10px] text-slate-500 block font-bold">완판 {rank.cleanPlateCount}회</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
