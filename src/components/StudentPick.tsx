/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MenuPair, VoteRecord, SatisfactionRecord } from '../types';
import { Vote, Star, ThumbsUp, Check, AlertCircle, Sparkles, Smile, MessageSquare, Utensils } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StudentPickProps {
  currentMenuPair: MenuPair;
  votes: VoteRecord[];
  onVote: (optionId: string) => void;
  onAddSatisfaction: (rating: number, tags: string[], comment: string, menuName: string) => void;
}

const PRESET_FEEDBACK_TAGS = [
  '간이 아주 딱 맞아요',
  '고기가 엄청 부드러워요',
  '양념이 매콤달콤해요',
  '바삭함이 최고예요',
  '양이 엄청 푸짐해요',
  '조금 더 뜨거우면 좋겠어요',
  '저한테는 조금 매워요',
  '잔반 제로 성공!',
  '매일 나왔으면 좋겠어요'
];

export default function StudentPick({
  currentMenuPair,
  votes,
  onVote,
  onAddSatisfaction
}: StudentPickProps) {
  // Check if student already voted today
  const [studentId] = useState('std-curr-user'); // Simulated logged in student
  const todayVote = votes.find(v => v.date === currentMenuPair.date && v.studentId === studentId);
  const totalVotesForPair = votes.filter(v => 
    votes.some(v2 => v2.date === currentMenuPair.date && (v2.optionId === currentMenuPair.optionA.id || v2.optionId === currentMenuPair.optionB.id))
  ).length;

  const votesA = votes.filter(v => v.optionId === currentMenuPair.optionA.id).length;
  const votesB = votes.filter(v => v.optionId === currentMenuPair.optionB.id).length;
  const pctA = totalVotesForPair > 0 ? Math.round((votesA / totalVotesForPair) * 100) : 50;
  const pctB = totalVotesForPair > 0 ? Math.round((votesB / totalVotesForPair) * 100) : 50;

  // Survey states
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [comment, setComment] = useState('');
  const [surveySubmitted, setSurveySubmitted] = useState(false);
  const [isVotingLocked, setIsVotingLocked] = useState(false); // Simulate lunch starting, voting closes, satisfaction opens

  // Reset survey form on menu date change
  React.useEffect(() => {
    setRating(0);
    setHoverRating(0);
    setSelectedTags([]);
    setComment('');
    setSurveySubmitted(false);
  }, [currentMenuPair.date]);

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;

    // Determine which menu name we had for lunch (simulate the voted or preferred one)
    const activeMenuName = todayVote?.optionId === currentMenuPair.optionB.id 
      ? currentMenuPair.optionB.name 
      : currentMenuPair.optionA.name;

    onAddSatisfaction(rating, selectedTags, comment, activeMenuName);
    setSurveySubmitted(true);
    setTimeout(() => {
      // Keep state submitted
    }, 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="student-pick-module">
      {/* Menu Board Section (8 Cols on large) */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex justify-between items-center bg-white p-5 rounded-2xl border-2.5 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a]">
          <div>
            <span className="text-xs font-black text-emerald-700 bg-[#e8f5e9] px-3 py-1 rounded-full bento-badge">사전 투표 진행 중</span>
            <h2 className="text-lg font-black text-slate-900 mt-2 font-display">오늘의 메뉴 대결!</h2>
          </div>
          <div className="text-right text-xs text-slate-600 font-extrabold font-mono bg-yellow-100 px-3 py-1 border-2 border-slate-900 rounded-xl">
            투표 마감까지 35분 남음
          </div>
        </div>

        {/* The Menu Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Option A */}
          <motion.div 
            whileHover={{ y: -6 }}
            className={`relative rounded-3xl overflow-hidden border-2.5 transition-all duration-300 flex flex-col justify-between ${
              todayVote?.optionId === currentMenuPair.optionA.id 
                ? 'border-slate-900 bg-red-50/30 shadow-[8px_8px_0px_0px_#ef4444]' 
                : 'border-slate-900 bg-white shadow-[8px_8px_0px_0px_#0f172a] hover:shadow-[12px_12px_0px_0px_#0f172a]'
            }`}
            id="menu-option-a"
          >
            {todayVote?.optionId === currentMenuPair.optionA.id && (
              <div className="absolute top-4 right-4 bg-red-500 text-white p-1.5 rounded-full border-2 border-slate-900 shadow-md z-10">
                <Check className="h-4 w-4 stroke-[3px]" />
              </div>
            )}
            
            <div className="p-6">
              <div className="text-4xl mb-4 bg-red-50 w-16 h-16 rounded-2xl border-2 border-slate-900 flex items-center justify-center shadow-[3px_3px_0px_0px_#0f172a]">
                {currentMenuPair.optionA.imageUrl}
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-black text-red-700 bg-red-50 px-2.5 py-1 rounded-full border border-red-200 uppercase font-mono">
                  {currentMenuPair.optionA.type}
                </span>
                <h3 className="text-xl font-black text-slate-900 tracking-tight leading-snug font-display">
                  {currentMenuPair.optionA.name}
                </h3>
                <p className="text-sm text-slate-600 font-medium leading-relaxed min-h-[3.5rem]">
                  {currentMenuPair.optionA.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t-2 border-dashed border-slate-100">
                <span className="text-xs font-bold text-slate-800 bg-slate-100 border-2 border-slate-900 px-2.5 py-1 rounded-xl">
                  🔥 {currentMenuPair.optionA.calories} kcal
                </span>
                <span className="text-xs font-bold text-slate-800 bg-slate-100 border-2 border-slate-900 px-2.5 py-1 rounded-xl">
                  🥩 단백질 {currentMenuPair.optionA.protein}g
                </span>
              </div>

              <div className="mt-3">
                <p className="text-xs text-slate-500 font-bold">
                  ⚠️ 알레르기 성분: {currentMenuPair.optionA.allergens.join(', ')}
                </p>
              </div>
            </div>

            <div className="p-6 bg-slate-50/80 border-t-2 border-slate-900">
              {todayVote ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-black text-slate-700 font-mono">
                    <span>현재 지지도</span>
                    <span>{pctA}% ({votesA}표)</span>
                  </div>
                  <div className="w-full bg-white h-4 border-2 border-slate-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${pctA}%` }}
                      className="bg-red-500 h-full rounded-full"
                    />
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => onVote(currentMenuPair.optionA.id)}
                  className="w-full bg-red-500 hover:bg-red-600 active:scale-95 text-white font-black py-3 px-4 rounded-xl transition duration-200 flex items-center justify-center gap-2 text-sm bento-btn"
                  id="btn-vote-a"
                >
                  <Vote className="h-4 w-4" />
                  매운맛에 한 표!
                </button>
              )}
            </div>
          </motion.div>

          {/* Option B */}
          <motion.div 
            whileHover={{ y: -6 }}
            className={`relative rounded-3xl overflow-hidden border-2.5 transition-all duration-300 flex flex-col justify-between ${
              todayVote?.optionId === currentMenuPair.optionB.id 
                ? 'border-slate-900 bg-indigo-50/30 shadow-[8px_8px_0px_0px_#6366f1]' 
                : 'border-slate-900 bg-white shadow-[8px_8px_0px_0px_#0f172a] hover:shadow-[12px_12px_0px_0px_#0f172a]'
            }`}
            id="menu-option-b"
          >
            {todayVote?.optionId === currentMenuPair.optionB.id && (
              <div className="absolute top-4 right-4 bg-indigo-500 text-white p-1.5 rounded-full border-2 border-slate-900 shadow-md z-10">
                <Check className="h-4 w-4 stroke-[3px]" />
              </div>
            )}
            
            <div className="p-6">
              <div className="text-4xl mb-4 bg-indigo-50 w-16 h-16 rounded-2xl border-2 border-slate-900 flex items-center justify-center shadow-[3px_3px_0px_0px_#0f172a]">
                {currentMenuPair.optionB.imageUrl}
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-black text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-200 uppercase font-mono">
                  {currentMenuPair.optionB.type}
                </span>
                <h3 className="text-xl font-black text-slate-900 tracking-tight leading-snug font-display">
                  {currentMenuPair.optionB.name}
                </h3>
                <p className="text-sm text-slate-600 font-medium leading-relaxed min-h-[3.5rem]">
                  {currentMenuPair.optionB.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t-2 border-dashed border-slate-100">
                <span className="text-xs font-bold text-slate-800 bg-slate-100 border-2 border-slate-900 px-2.5 py-1 rounded-xl">
                  🔥 {currentMenuPair.optionB.calories} kcal
                </span>
                <span className="text-xs font-bold text-slate-800 bg-slate-100 border-2 border-slate-900 px-2.5 py-1 rounded-xl">
                  🥩 단백질 {currentMenuPair.optionB.protein}g
                </span>
              </div>

              <div className="mt-3">
                <p className="text-xs text-slate-500 font-bold">
                  ⚠️ 알레르기 성분: {currentMenuPair.optionB.allergens.join(', ')}
                </p>
              </div>
            </div>

            <div className="p-6 bg-slate-50/80 border-t-2 border-slate-900">
              {todayVote ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-black text-slate-700 font-mono">
                    <span>현재 지지도</span>
                    <span>{pctB}% ({votesB}표)</span>
                  </div>
                  <div className="w-full bg-white h-4 border-2 border-slate-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${pctB}%` }}
                      className="bg-indigo-500 h-full rounded-full"
                    />
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => onVote(currentMenuPair.optionB.id)}
                  className="w-full bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white font-black py-3 px-4 rounded-xl transition duration-200 flex items-center justify-center gap-2 text-sm bento-btn"
                  id="btn-vote-b"
                >
                  <Vote className="h-4 w-4" />
                  순한맛에 한 표!
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {todayVote && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 bg-emerald-50 border-2.5 border-slate-900 rounded-2xl flex items-center gap-3 shadow-[4px_4px_0px_0px_#0f172a]"
          >
            <Sparkles className="text-emerald-600 h-6 w-6 shrink-0" />
            <p className="text-sm text-slate-800 font-bold">
              성공적으로 투표가 반영되었습니다! 사전 투표 결과는 조리실에서 실시간으로 확인하여 당일 잔식량을 줄이는 기초 자료로 사용됩니다.
            </p>
          </motion.div>
        )}
      </div>

      {/* Satisfaction Survey Section (5 Cols on large) */}
      <div className="lg:col-span-5">
        <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] space-y-6">
          <div className="flex items-center gap-2">
            <Utensils className="text-orange-500 h-6 w-6 stroke-[2.5px]" />
            <h2 className="text-xl font-black text-slate-900 font-display">오늘의 급식 만족도 조사</h2>
          </div>
          <p className="text-sm text-slate-600 font-medium leading-relaxed">
            점심식사를 마치셨나요? 한줄평과 키워드를 선택해 의견을 전달해주세요. 여러분의 의견이 더 나은 식단을 만듭니다!
          </p>

          <AnimatePresence mode="wait">
            {!surveySubmitted ? (
              <form onSubmit={handleSurveySubmit} className="space-y-6" id="satisfaction-form">
                {/* Star rating logic */}
                <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a]">
                  <label className="text-xs font-black text-slate-800 block text-center uppercase tracking-wider">
                    오늘 급식의 전반적인 만족도는 어떠셨나요?
                  </label>
                  <div className="flex justify-center gap-3 py-1">
                    {[1, 2, 3, 4, 5].map((index) => {
                      const isActive = index <= (hoverRating || rating);
                      return (
                        <button
                          key={index}
                          type="button"
                          onMouseEnter={() => setHoverRating(index)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setRating(index)}
                          className="focus:outline-none transition-transform duration-100 hover:scale-125 cursor-pointer"
                        >
                          <Star
                            className={`h-9 w-9 ${
                              isActive 
                                ? 'fill-yellow-400 text-slate-900 stroke-[2px]' 
                                : 'text-slate-300 fill-slate-50 stroke-[2px]'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  {rating > 0 && (
                    <p className="text-xs text-center font-extrabold text-orange-600 animate-pulse">
                      {rating === 5 ? '최고였어요! 😍' : rating === 4 ? '맛있었어요! 😊' : rating === 3 ? '보통이었어요 😐' : rating === 2 ? '조금 아쉬워요 🙁' : '기대 이하예요 😢'}
                    </p>
                  )}
                </div>

                {/* Feedback Tags */}
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-800 block uppercase tracking-wider">
                    매칭되는 한줄 키워드를 골라주세요 (중복 선택 가능)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {PRESET_FEEDBACK_TAGS.map((tag) => {
                      const isSelected = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`text-xs px-3 py-2 rounded-xl border-2 transition duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-orange-400 border-slate-900 text-slate-900 font-extrabold shadow-[2px_2px_0px_0px_#0f172a]'
                              : 'bg-white border-slate-900 text-slate-700 font-bold hover:bg-slate-50'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Comment */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-800 block flex items-center gap-1 uppercase tracking-wider">
                    <MessageSquare className="h-4 w-4 text-slate-600" />
                    추가하고 싶은 말이나 건의사항 (선택)
                  </label>
                  <textarea
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="예: 다 좋았는데 당면 사리가 좀 더 많았으면 좋겠어요!"
                    className="w-full text-sm p-3 rounded-xl border-2 border-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent placeholder:text-slate-400 font-medium bg-white"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={rating === 0}
                  className={`w-full py-3.5 px-4 rounded-xl font-black text-slate-900 transition-all flex items-center justify-center gap-2 ${
                    rating === 0
                      ? 'bg-slate-100 text-slate-400 border-2 border-slate-200 cursor-not-allowed'
                      : 'bg-orange-400 hover:bg-orange-500 bento-btn cursor-pointer'
                  }`}
                  id="btn-submit-satisfaction"
                >
                  <Smile className="h-5 w-5" />
                  소중한 한 표 제출하기
                </button>
              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-4 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50"
              >
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 border-2 border-slate-900 rounded-full flex items-center justify-center mx-auto text-2xl shadow-[2px_2px_0px_0px_#0f172a]">
                  🎉
                </div>
                <h3 className="text-lg font-black text-slate-900 font-display">만족도 조사가 완료되었습니다!</h3>
                <p className="text-sm text-slate-600 font-medium px-6 leading-relaxed">
                  보내주신 고견은 영양교사와 조리부서에 즉각 피드백되어 차기 식단 보완 및 구성 비율 조정에 핵심 지표로 반영됩니다.
                </p>
                <button
                  onClick={() => {
                    setSurveySubmitted(false);
                    setRating(0);
                    setSelectedTags([]);
                    setComment('');
                  }}
                  className="text-xs text-orange-600 hover:text-orange-700 font-black underline cursor-pointer"
                >
                  새 만족도 추가 제출하기
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
